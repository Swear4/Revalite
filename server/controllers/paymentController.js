const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const User = require('../models/User');
const Formation = require('../models/Formation'); 
const Revenue = require('../models/Revenue');

// Plans de prix optimisés
const PRICING_PLANS = {
  // Premium Argent (abonnements)
  silver_monthly: {
    amount: 999, // 9.99€
    name: 'Premium Argent Mensuel',
    interval: 'month',
    trialDays: 7,
    category: 'manifestation'
  },
  silver_yearly: {
    amount: 8999, // 89.99€ 
    name: 'Premium Argent Annuel',
    interval: 'year', 
    trialDays: 14,
    category: 'manifestation'
  },
  
  // Premium Gold (paiement unique)
  gold_lifetime: {
    amount: 19999, // 199.99€
    name: 'Premium Gold - Accès Nutrition à Vie',
    type: 'one_time',
    category: 'nutrition'
  }
};

exports.createFormationCheckout = async (req, res) => {
  try {
    const { formationId, userId } = req.body;
    
    const formation = await Formation.findById(formationId);
    if (!formation) {
      return res.status(404).json({ message: 'Formation non trouvée' });
    }
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    
    // Vérifier si l'utilisateur a déjà acheté cette formation
    const alreadyPurchased = user.purchasedFormations.some(
      pf => pf.formationId.toString() === formationId
    );
    
    if (alreadyPurchased) {
      return res.status(400).json({ message: 'Formation déjà achetée' });
    }
    
    const session = await stripe.checkout.sessions.create({
      customer: user.stripeCustomerId,
      payment_method_types: ['card'],
      
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: formation.title,
            description: formation.description,
            images: [formation.thumbnailUrl]
          },
          unit_amount: formation.price * 100 // Convertir en centimes
        },
        quantity: 1
      }],
      
      mode: 'payment', // Paiement unique
      
      success_url: `${process.env.CLIENT_URL}/formation/${formationId}?payment=success`,
      cancel_url: `${process.env.CLIENT_URL}/formation/${formationId}?payment=cancelled`,
      
      metadata: {
        userId: userId,
        formationId: formationId,
        type: 'formation_purchase',
        amount: formation.price * 100
      }
    });
    
    res.json({ sessionId: session.id });
    
  } catch (error) {
    console.error('Erreur création checkout formation:', error);
    res.status(500).json({ message: error.message });
  }
};

// Créer une session de paiement Stripe avec Connect
exports.createCheckoutSession = async (req, res) => {
  try {
    const { plan, userId } = req.body;

    if (!PRICING_PLANS[plan]) {
      return res.status(400).json({ message: 'Plan invalide' });
    }

    const selectedPlan = PRICING_PLANS[plan];
    const platformFeeAmount = Math.round(selectedPlan.amount * (process.env.PLATFORM_FEE_PERCENT / 100));
    const motherFeeAmount = Math.round(selectedPlan.amount * (process.env.CELINE_PERCENTAGE / 100));

    // Créer ou récupérer le client Stripe
    let customer;
    const user = await User.findById(userId);

    if (user.stripeCustomerId) {
      customer = await stripe.customers.retrieve(user.stripeCustomerId);
    } else {
      customer = await stripe.customers.create({
        email: user.email,
        name: user.username,
        metadata: { userId: userId }
      });

      // Sauvegarder l'ID client
      await User.findByIdAndUpdate(userId, { stripeCustomerId: customer.id });
    }

    // Créer la session avec essai gratuit
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: selectedPlan.name,
            description: `Accès premium aux contenus nutrition et manifestation de Céline`,
            images: ['https://votre-domaine.com/images/premium-preview.jpg']
          },
          unit_amount: selectedPlan.amount,
          recurring: { interval: selectedPlan.interval }
        },
        quantity: 1
      }],
      mode: 'subscription',
      success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}&plan=${plan}`,
      cancel_url: `${process.env.CLIENT_URL}/premium?cancelled=true`,
      subscription_data: {
        application_fee_percent: parseFloat(process.env.PLATFORM_FEE_PERCENT),
        transfer_data: {
          destination: process.env.CONNECTED_ACCOUNT_ID
        },
        metadata: {
          userId: userId,
          plan: plan,
          platformFeeAmount: platformFeeAmount,
          motherFeeAmount: motherFeeAmount
        }
      },
      metadata: {
        userId: userId,
        plan: plan,
        platformFee: platformFeeAmount,
        motherFee: motherFeeAmount
      }
    });

    res.json({
      sessionId: session.id,
      trialDays: selectedPlan.trialDays
    });

  } catch (error) {
    console.error('Erreur création session:', error);
    res.status(500).json({
      message: 'Erreur lors de la création de la session de paiement',
      error: error.message
    });
  }
};

// Gestion automatisée des webhooks
exports.handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body, 
      sig, 
      process.env.WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Erreur webhook:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event.data.object);
        break;
        
      case 'invoice.payment_succeeded':
        await handlePaymentSucceeded(event.data.object);
        break;
        
      case 'customer.subscription.created':
        await handleSubscriptionCreated(event.data.object);
        break;
        
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object);
        break;
        
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object);
        break;
        
      case 'invoice.payment_failed':
        await handlePaymentFailed(event.data.object);
        break;
        
      default:
        console.log(`Événement non géré: ${event.type}`);
    }
    
    res.json({ received: true });
    
  } catch (error) {
    console.error('Erreur traitement webhook:', error);
    res.status(500).json({ error: error.message });
  }
};

// Fonctions de traitement des événements
async function handleCheckoutCompleted(session) {
  const userId = session.metadata.userId;
  const type = session.metadata.type;

  if (type === 'apero_reservation') {
    // Réservation d'apéro
    const aperoId = session.metadata.aperoId;
    const userId = session.metadata.userId;
    const name = session.metadata.name;
    const email = session.metadata.email;
    const phone = session.metadata.phone;
    const message = session.metadata.message;

    // Créer la réservation
    const reservation = new AperoReservation({
      apero: aperoId,
      user: userId,
      name,
      email,
      phone,
      message,
      stripePaymentIntentId: session.payment_intent,
      amount: session.amount_total,
      paymentStatus: 'succeeded',
      status: 'confirmed'
    });

    await reservation.save();

    // TODO: Envoyer email de confirmation
    console.log(`Réservation apéro confirmée pour ${name} (${email})`);
  }
  
  if (type === 'formation_purchase') {
    // Achat de formation
    const formationId = session.metadata.formationId;
    const amount = parseInt(session.metadata.amount);
    
    await User.findByIdAndUpdate(userId, {
      $push: {
        purchasedFormations: {
          formationId: formationId,
          purchaseDate: new Date(),
          amount: amount
        }
      }
    });
    
  } else if (type === 'gold_lifetime') {
    // Premium Gold
    await User.findByIdAndUpdate(userId, {
      premiumGold: true,
      premiumGoldPurchaseDate: new Date()
    });
    
  } else {
    // Premium Argent (ancien système)
    const plan = session.metadata.plan;
    await User.findByIdAndUpdate(userId, {
      isPremium: true,
      subscriptionType: plan,
      subscriptionId: session.subscription,
      subscriptionStatus: 'trialing'
    });
  }
}

async function handlePaymentSucceeded(invoice) {
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
  const userId = subscription.metadata.userId;
  const plan = subscription.metadata.plan;

  const totalAmount = invoice.amount_paid;
  const stripeFeeAmount = Math.round(totalAmount * 0.029) + 25; // 2.9% + 0.25€
  const platformFee = subscription.metadata.platformFeeAmount;
  const motherFee = subscription.metadata.motherFeeAmount;

  const celineAmount = totalAmount - platformFee - stripeFeeAmount;

  const revenue = new Revenue({
    stripePaymentIntentId: invoice.payment_intent,
    stripeCustomerId: invoice.customer,
    totalAmount: totalAmount,
    platformFee: platformFee,
    celineAmount: celineAmount,
    stripeFee: stripeFeeAmount,
    productType: `${plan}_subscription`,
    userId: userId,
    paymentStatus: 'succeeded',
    subscriptionPeriodStart: new Date(invoice.period_start * 1000),
    subscriptionPeriodEnd: new Date(invoice.period_end * 1000),
    description: `Paiement abonnement ${plan}`,
    paymentDate: new Date(invoice.created * 1000)
  });

  await revenue.save();

  await User.findByIdAndUpdate(userId, {
    subscriptionStatus: 'active',
    lastPaymentDate: new Date()
  });

  console.log(`Paiement réussi: ${totalAmount / 100}€ - Platform: ${platformFee / 100}€ - Céline: ${celineAmount / 100}€`);
}

async function handleSubscriptionDeleted(subscription) {
  const userId = subscription.metadata.userId;
  
  await User.findByIdAndUpdate(userId, {
    isPremium: false,
    subscriptionType: 'free',
    subscriptionStatus: 'canceled',
    subscriptionId: null
  });
  
  console.log(`Abonnement annulé pour user ${userId}`);
}

async function handlePaymentFailed(invoice) {
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
  const userId = subscription.metadata.userId;
  
  await User.findByIdAndUpdate(userId, {
    subscriptionStatus: 'past_due'
  });
  
  // TODO: Envoyer email de relance
  console.log(`Paiement échoué pour user ${userId}`);
}

// Dashboard revenus en temps réel
exports.getRevenueDashboard = async (req, res) => {
  try {
    if (!['admin', 'super_admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Accès refusé' });
    }
    
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    
    // Revenus du mois
    const monthlyRevenues = await Revenue.aggregate([
      { $match: { paymentDate: { $gte: startOfMonth }, paymentStatus: 'succeeded' } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          platformFees: { $sum: '$platformFee' },
          celineRevenue: { $sum: '$celineAmount' },
          stripeFees: { $sum: '$stripeFee' },
          transactionCount: { $sum: 1 }
        }
      }
    ]);
    
    // Revenus annuels
    const yearlyRevenues = await Revenue.aggregate([
      { $match: { paymentDate: { $gte: startOfYear }, paymentStatus: 'succeeded' } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          platformFees: { $sum: '$platformFee' },
          celineRevenue: { $sum: '$celineAmount' },
          stripeFees: { $sum: '$stripeFee' },
          transactionCount: { $sum: 1 }
        }
      }
    ]);
    
    // Abonnements actifs
    const activeSubscriptions = await User.countDocuments({
      subscriptionStatus: { $in: ['active', 'trialing'] }
    });
    
    // Répartition par plan
    const planDistribution = await User.aggregate([
      { $match: { isPremium: true } },
      { $group: { _id: '$subscriptionType', count: { $sum: 1 } } }
    ]);
    
    // Revenus par semaine (4 dernières semaines)
    const weeklyTrends = await Revenue.aggregate([
      {
        $match: {
          paymentDate: { $gte: new Date(now - 28 * 24 * 60 * 60 * 1000) },
          paymentStatus: 'succeeded'
        }
      },
      {
        $group: {
          _id: {
            week: { $week: '$paymentDate' },
            year: { $year: '$paymentDate' }
          },
          revenue: { $sum: '$totalAmount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.week': 1 } }
    ]);
    
    res.json({
      monthly: monthlyRevenues[0] || { totalRevenue: 0, platformFees: 0, celineRevenue: 0, stripeFees: 0, transactionCount: 0 },
      yearly: yearlyRevenues[0] || { totalRevenue: 0, platformFees: 0, celineRevenue: 0, stripeFees: 0, transactionCount: 0 },
      activeSubscriptions,
      planDistribution,
      weeklyTrends,
      conversionRate: await calculateConversionRate(),
      churnRate: await calculateChurnRate(),
      avgRevenuePerUser: await calculateARPU()
    });
    
  } catch (error) {
    console.error('Erreur dashboard:', error);
    res.status(500).json({ message: error.message });
  }
};

// Métriques avancées
async function calculateConversionRate() {
  const totalUsers = await User.countDocuments({});
  const premiumUsers = await User.countDocuments({ isPremium: true });
  return totalUsers > 0 ? ((premiumUsers / totalUsers) * 100).toFixed(2) : 0;
}

async function calculateChurnRate() {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const canceledLastMonth = await User.countDocuments({
    subscriptionStatus: 'canceled',
    updatedAt: { $gte: thirtyDaysAgo }
  });
  const activeLastMonth = await User.countDocuments({
    subscriptionStatus: 'active',
    createdAt: { $lt: thirtyDaysAgo }
  });
  return activeLastMonth > 0 ? ((canceledLastMonth / activeLastMonth) * 100).toFixed(2) : 0;
}

async function calculateARPU() {
  const revenues = await Revenue.aggregate([
    { $match: { paymentStatus: 'succeeded' } },
    { $group: { _id: '$userId', totalRevenue: { $sum: '$totalAmount' } } },
    { $group: { _id: null, avgRevenue: { $avg: '$totalRevenue' } } }
  ]);
  return revenues.length > 0 ? (revenues[0].avgRevenue / 100).toFixed(2) : 0;
}

// Gestion des remboursements
exports.createRefund = async (req, res) => {
  try {
    const { paymentIntentId, amount, reason } = req.body;
    
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount, // En centimes
      reason: reason || 'requested_by_customer'
    });
    
    // Mettre à jour la base de données
    await Revenue.findOneAndUpdate(
      { stripePaymentIntentId: paymentIntentId },
      { paymentStatus: 'refunded' }
    );
    
    res.json({ success: true, refund: refund });
    
  } catch (error) {
    console.error('Erreur remboursement:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = exports;