const Apero = require('../models/Apero');
const AperoReservation = require('../models/AperoReservation');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// 📅 Obtenir tous les apéros futurs (publics)
exports.getUpcomingAperos = async (req, res) => {
  try {
    const now = new Date();
    
    const aperos = await Apero.find({
      date: { $gte: now },
      isActive: true
    })
    .sort({ date: 1 })
    .populate('createdBy', 'username')
    .lean();

    // Ajouter le nombre de places restantes
    const aperosWithAvailability = await Promise.all(
      aperos.map(async (apero) => {
        const reservationsCount = await AperoReservation.countDocuments({
          apero: apero._id,
          paymentStatus: 'succeeded',
          status: { $in: ['confirmed', 'attended'] }
        });
        
        return {
          ...apero,
          reservedSpots: reservationsCount,
          availableSpots: apero.maxParticipants - reservationsCount,
          isFullyBooked: reservationsCount >= apero.maxParticipants
        };
      })
    );

    res.json(aperosWithAvailability);
  } catch (error) {
    console.error('Erreur récupération apéros:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// 🔍 Obtenir un apéro spécifique
exports.getAperoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const apero = await Apero.findById(id)
      .populate('createdBy', 'username')
      .lean();

    if (!apero) {
      return res.status(404).json({ message: 'Apéro non trouvé' });
    }

    const reservationsCount = await AperoReservation.countDocuments({
      apero: apero._id,
      paymentStatus: 'succeeded',
      status: { $in: ['confirmed', 'attended'] }
    });
    
    const aperoWithAvailability = {
      ...apero,
      reservedSpots: reservationsCount,
      availableSpots: apero.maxParticipants - reservationsCount,
      isFullyBooked: reservationsCount >= apero.maxParticipants
    };

    res.json(aperoWithAvailability);
  } catch (error) {
    console.error('Erreur récupération apéro:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// 💳 Créer une session de paiement pour une réservation
exports.createReservationCheckout = async (req, res) => {
  try {
    const { aperoId, name, email, phone, message } = req.body;
    const userId = req.user._id;

    // Vérifier que l'apéro existe et est disponible
    const apero = await Apero.findById(aperoId);
    if (!apero) {
      return res.status(404).json({ message: 'Apéro non trouvé' });
    }

    if (new Date() > apero.date) {
      return res.status(400).json({ message: 'Cet apéro est déjà passé' });
    }

    // Vérifier si l'utilisateur a déjà une réservation
    const existingReservation = await AperoReservation.findOne({
      apero: aperoId,
      user: userId,
      paymentStatus: 'succeeded'
    });

    if (existingReservation) {
      return res.status(400).json({ message: 'Vous avez déjà réservé cet apéro' });
    }

    // Vérifier la disponibilité
    const reservationsCount = await AperoReservation.countDocuments({
      apero: aperoId,
      paymentStatus: 'succeeded',
      status: { $in: ['confirmed', 'attended'] }
    });

    if (reservationsCount >= apero.maxParticipants) {
      return res.status(400).json({ message: 'Apéro complet' });
    }

    // Créer ou récupérer le client Stripe
    let customer;
    if (req.user.stripeCustomerId) {
      customer = await stripe.customers.retrieve(req.user.stripeCustomerId);
    } else {
      customer = await stripe.customers.create({
        email: email,
        name: name,
        metadata: { userId: userId.toString() }
      });

      // Sauvegarder l'ID client
      await req.user.updateOne({ stripeCustomerId: customer.id });
    }

    // Créer la session de paiement
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: `Apéro Visionnaire - ${apero.title}`,
            description: `${apero.theme} - ${new Date(apero.date).toLocaleDateString('fr-FR')}`,
            images: [apero.imageUrl]
          },
          unit_amount: apero.price * 100 // Convertir en centimes
        },
        quantity: 1
      }],
      mode: 'payment',
      success_url: `${process.env.CLIENT_URL}/apero-reservation-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/apero/${aperoId}?cancelled=true`,
      metadata: {
        type: 'apero_reservation',
        aperoId: aperoId.toString(),
        userId: userId.toString(),
        name: name,
        email: email,
        phone: phone,
        message: message || ''
      }
    });

    res.json({ sessionId: session.id });

  } catch (error) {
    console.error('Erreur création session apéro:', error);
    res.status(500).json({ message: 'Erreur lors de la création de la session de paiement' });
  }
};

// 📋 Obtenir les réservations d'un utilisateur
exports.getUserReservations = async (req, res) => {
  try {
    const userId = req.user._id;

    const reservations = await AperoReservation.find({ user: userId })
      .populate('apero')
      .sort({ createdAt: -1 });

    res.json(reservations);
  } catch (error) {
    console.error('Erreur récupération réservations:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// 🔧 ADMIN - Créer un nouvel apéro
exports.createApero = async (req, res) => {
  try {
    const { title, description, date, location, address, maxParticipants, price, theme, imageUrl } = req.body;

    const apero = new Apero({
      title,
      description,
      date: new Date(date),
      location,
      address,
      maxParticipants,
      price,
      theme,
      imageUrl,
      createdBy: req.user._id
    });

    await apero.save();

    res.status(201).json({
      message: 'Apéro créé avec succès',
      apero
    });
  } catch (error) {
    console.error('Erreur création apéro:', error);
    res.status(500).json({ message: 'Erreur lors de la création de l\'apéro' });
  }
};

// 📊 ADMIN - Dashboard des apéros
exports.getAperosDashboard = async (req, res) => {
  try {
    if (!['admin', 'super_admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    const now = new Date();

    // Apéros à venir
    const upcomingAperos = await Apero.find({
      date: { $gte: now },
      isActive: true
    }).sort({ date: 1 });

    // Apéros passés (les 5 derniers)
    const pastAperos = await Apero.find({
      date: { $lt: now }
    }).sort({ date: -1 }).limit(5);

    // Statistiques générales
    const totalAperos = await Apero.countDocuments();
    const totalReservations = await AperoReservation.countDocuments({ paymentStatus: 'succeeded' });
    const totalRevenue = await AperoReservation.aggregate([
      { $match: { paymentStatus: 'succeeded' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    // Réservations pour chaque apéro à venir
    const aperosWithReservations = await Promise.all(
      upcomingAperos.map(async (apero) => {
        const reservations = await AperoReservation.find({
          apero: apero._id,
          paymentStatus: 'succeeded'
        }).populate('user', 'username email').sort({ createdAt: -1 });

        return {
          ...apero.toObject(),
          reservations,
          reservedSpots: reservations.length,
          availableSpots: apero.maxParticipants - reservations.length
        };
      })
    );

    res.json({
      upcomingAperos: aperosWithReservations,
      pastAperos,
      stats: {
        totalAperos,
        totalReservations,
        totalRevenue: totalRevenue[0]?.total || 0
      }
    });

  } catch (error) {
    console.error('Erreur dashboard apéros:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// ✏️ ADMIN - Modifier un apéro
exports.updateApero = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const apero = await Apero.findByIdAndUpdate(
      id,
      { ...updates, date: new Date(updates.date) },
      { new: true }
    );

    if (!apero) {
      return res.status(404).json({ message: 'Apéro non trouvé' });
    }

    res.json({
      message: 'Apéro mis à jour avec succès',
      apero
    });
  } catch (error) {
    console.error('Erreur mise à jour apéro:', error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour' });
  }
};

// 🗑️ ADMIN - Supprimer un apéro
exports.deleteApero = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier s'il y a des réservations
    const reservationsCount = await AperoReservation.countDocuments({
      apero: id,
      paymentStatus: 'succeeded'
    });

    if (reservationsCount > 0) {
      return res.status(400).json({ 
        message: `Impossible de supprimer : ${reservationsCount} réservation(s) confirmée(s)` 
      });
    }

    const apero = await Apero.findByIdAndDelete(id);
    if (!apero) {
      return res.status(404).json({ message: 'Apéro non trouvé' });
    }

    res.json({ message: 'Apéro supprimé avec succès' });
  } catch (error) {
    console.error('Erreur suppression apéro:', error);
    res.status(500).json({ message: 'Erreur lors de la suppression' });
  }
};

module.exports = exports;