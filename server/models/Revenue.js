const mongoose = require('mongoose');

const revenueSchema = new mongoose.Schema({
  // Transaction principale
  stripePaymentIntentId: { type: String, required: true, unique: true },
  stripeCustomerId: { type: String, required: true },
  
  // Montants (en centimes)
  totalAmount: { type: Number, required: true },
  platformFee: { type: Number, required: true },
  celineAmount: { type: Number, required: true },
  stripeFee: { type: Number, required: true },
  
  // Informations produit
  productType: {
    type: String,
    enum: ['silver_monthly', 'silver_yearly', 'gold_lifetime', 'formation_purchase'],
    required: true
  },
  productId: { type: String },
  
  // Utilisateur
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Statuts
  paymentStatus: {
    type: String,
    enum: ['pending', 'succeeded', 'failed', 'refunded'],
    default: 'pending'
  },
  
  transferStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  
  // Dates
  paymentDate: { type: Date, default: Date.now },
  transferDate: { type: Date },
  
  // Métadonnées
  currency: { type: String, default: 'eur' },
  description: { type: String },
  
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Revenue', revenueSchema);