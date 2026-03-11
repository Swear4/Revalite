const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  // Champs de réinitialisation de mot de passe
  passwordResetToken: {
    type: String,
    default: null
  },
  passwordResetExpires: {
    type: Date,
    default: null
  },
  // Paramètres utilisateur
  settings: {
    notifications: {
      email: { type: Boolean, default: true },
      newVideos: { type: Boolean, default: true },
      promotions: { type: Boolean, default: true },
      newsletter: { type: Boolean, default: true }
    },
    privacy: {
      profileVisible: { type: Boolean, default: false },
      showProgress: { type: Boolean, default: true },
      analyticsOptOut: { type: Boolean, default: false }
    },
    preferences: {
      theme: { type: String, enum: ['light', 'dark', 'auto'], default: 'light' },
      language: { type: String, default: 'fr' },
      videoQuality: { type: String, enum: ['auto', 'hd', 'sd'], default: 'auto' }
    }
  },
  // Premium tiers
  isPremiumSilver: {
    type: Boolean,
    default: false
  },
  isPremiumGold: {
    type: Boolean,
    default: false
  },
  // Formations achetées séparément
  purchasedFormations: [{
    formationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Formation' },
    purchaseDate: { type: Date, default: Date.now },
    amount: { type: Number, required: true }
  }],
  // Champs système
  role: {
    type: String,
    enum: ['user', 'admin', 'super_admin'],
    default: 'user'
  },
  stripeCustomerId: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: null
  },
  // Champs Stripe (gardés pour compatibilité)
  subscriptionType: {
    type: String,
    enum: ['free', 'premium_silver_monthly', 'premium_silver_yearly'],
    default: 'free'
  },
  subscriptionId: {
    type: String,
    default: null
  },
  subscriptionStatus: {
    type: String,
    enum: ['active', 'canceled', 'past_due', 'incomplete', 'trialing', null],
    default: null
  }
});

// Méthodes pour la réinitialisation du mot de passe
userSchema.methods.createPasswordResetToken = function() {
  const resetToken = crypto.randomBytes(32).toString('hex');
  
  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  
  this.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 heure
  
  return resetToken;
};

userSchema.methods.verifyPasswordResetToken = function(token) {
  const hashedToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');
  
  return this.passwordResetToken === hashedToken && 
         this.passwordResetExpires > Date.now();
};

// Méthodes existantes
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);