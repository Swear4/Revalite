const Formation = require('../models/Formation');
const Video = require('../models/Video');

exports.getFormations = async (req, res) => {
  try {
    const isPremiumUser = req.user && (req.user.isPremium || req.user.subscriptionType !== 'free');
    const category = req.query.category;
    
    let query = {};
    
    // Filtrer par catégorie si spécifié
    if (category) {
      query.category = category;
    }
    
    // Récupérer toutes les formations
    let formations = await Formation.find(query)
      .sort({ createdAt: -1 })
      .select('-__v');
    
    // Filtrer les formations premium si l'utilisateur n'est pas premium
    if (!isPremiumUser) {
      formations = formations.filter(formation => !formation.isPremium);
    }
    
    res.status(200).json(formations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFormation = async (req, res) => {
  try {
    const formation = await Formation.findById(req.params.id);
    
    if (!formation) {
      return res.status(404).json({ message: 'Formation not found' });
    }
    
    const isPremiumUser = req.user && (req.user.isPremium || req.user.subscriptionType !== 'free');
    
    // Vérifier l'accès premium
    if (formation.isPremium && !isPremiumUser) {
      return res.status(200).json({ 
        ...formation.toObject(),
        accessDenied: true,
        message: 'This formation requires premium access.',
        isPremium: true
      });
    }
    
    res.status(200).json(formation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createFormation = async (req, res) => {
  try {
    const newFormation = new Formation(req.body);
    const savedFormation = await newFormation.save();
    res.status(201).json(savedFormation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateFormation = async (req, res) => {
  try {
    const updatedFormation = await Formation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedFormation) {
      return res.status(404).json({ message: 'Formation not found' });
    }
    
    res.status(200).json(updatedFormation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteFormation = async (req, res) => {
  try {
    const formation = await Formation.findById(req.params.id);
    
    if (!formation) {
      return res.status(404).json({ message: 'Formation not found' });
    }
    
    // Supprimer toutes les vidéos liées à cette formation
    await Video.deleteMany({ formation_id: formation._id });
    
    await Formation.findByIdAndDelete(req.params.id);
    
    res.status(200).json({ message: 'Formation and related videos deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};