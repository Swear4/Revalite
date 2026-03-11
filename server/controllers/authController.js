const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { sendPasswordResetEmail, sendPasswordChangeConfirmation } = require('../utils/emailService');


const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    
    if (user) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        // Premium fields
        isPremiumSilver: user.isPremiumSilver,
        isPremiumGold: user.isPremiumGold,
        // Champs existants
        role: user.role,
        subscriptionType: user.subscriptionType,
        purchasedFormations: user.purchasedFormations,
        settings: user.settings,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        isPremiumSilver: user.isPremiumSilver,
        isPremiumGold: user.isPremiumGold,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      username,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        isPremiumSilver: user.isPremiumSilver,
        isPremiumGold: user.isPremiumGold,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ 
        message: 'Aucun compte associé à cette adresse email.' 
      });
    }

    // Générer le token de réinitialisation
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    // Envoyer l'email
    const emailSent = await sendPasswordResetEmail(user.email, resetToken);
    
    if (emailSent) {
      res.json({
        message: 'Un email de réinitialisation a été envoyé à votre adresse.',
        success: true
      });
    } else {
      // Supprimer le token si l'email n'a pas pu être envoyé
      user.passwordResetToken = null;
      user.passwordResetExpires = null;
      await user.save({ validateBeforeSave: false });
      
      res.status(500).json({
        message: 'Erreur lors de l\'envoi de l\'email. Veuillez réessayer.'
      });
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Réinitialiser le mot de passe
exports.resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({
        message: 'Le mot de passe doit contenir au moins 6 caractères.'
      });
    }

    // Hacher le token reçu pour le comparer
    const hashedToken = require('crypto')
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        message: 'Token invalide ou expiré.'
      });
    }

    // Mettre à jour le mot de passe
    user.password = password;
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await user.save();

    // Envoyer un email de confirmation
    await sendPasswordChangeConfirmation(user.email, user.username);

    res.json({
      message: 'Mot de passe réinitialisé avec succès.',
      success: true
    });

  } catch (error) {
    console.error('Erreur resetPassword:', error);
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour les paramètres utilisateur
exports.updateSettings = async (req, res) => {
  try {
    const { settings } = req.body;
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Fusionner les nouveaux paramètres avec les existants
    user.settings = {
      ...user.settings.toObject(),
      ...settings
    };

    await user.save();

    res.json({
      message: 'Paramètres mis à jour avec succès',
      settings: user.settings
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Changer le mot de passe (depuis les paramètres)
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Vérifier le mot de passe actuel
    const isCurrentPasswordValid = await user.matchPassword(currentPassword);
    if (!isCurrentPasswordValid) {
      return res.status(400).json({ 
        message: 'Mot de passe actuel incorrect' 
      });
    }

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({
        message: 'Le nouveau mot de passe doit contenir au moins 6 caractères'
      });
    }

    // Mettre à jour le mot de passe
    user.password = newPassword;
    await user.save();

    // Envoyer un email de confirmation
    await sendPasswordChangeConfirmation(user.email, user.username);

    res.json({
      message: 'Mot de passe modifié avec succès',
      success: true
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ 
        message: 'Mot de passe incorrect' 
      });
    }

    // Supprimer l'utilisateur
    await User.findByIdAndDelete(req.user._id);

    res.json({
      message: 'Compte supprimé avec succès',
      success: true
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.upgradeToPremium = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.isPremium = true;
      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        isPremium: updatedUser.isPremium,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        isPremium: user.isPremium,
        createdAt: user.createdAt,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Error in getUserProfile:', error);
    res.status(500).json({ message: error.message });
  }
};