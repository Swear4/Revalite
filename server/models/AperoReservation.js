const mongoose = require('mongoose');

const aperoReservationSchema = new mongoose.Schema({
  apero: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Apero',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Informations de contact
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  // Paiement
  stripePaymentIntentId: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'succeeded', 'failed', 'refunded'],
    default: 'pending'
  },
  // Statut de la réservation
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'attended', 'no_show'],
    default: 'confirmed'
  },
  // Messages optionnels
  message: {
    type: String,
    maxlength: 500
  },
  // Notifications
  reminderSent: {
    type: Boolean,
    default: false
  },
  confirmationSent: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index pour éviter les doublons et pour les recherches
aperoReservationSchema.index({ apero: 1, user: 1 }, { unique: true });
aperoReservationSchema.index({ paymentStatus: 1, status: 1 });

module.exports = mongoose.model('AperoReservation', aperoReservationSchema);