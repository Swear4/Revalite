const mongoose = require('mongoose');

const aperoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    required: true,
    default: 'Pornic et région'
  },
  address: {
    type: String,
    required: true
  },
  maxParticipants: {
    type: Number,
    required: true,
    default: 12
  },
  price: {
    type: Number,
    required: true,
    default: 25 // 25€
  },
  theme: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    default: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index pour les recherches
aperoSchema.index({ date: 1, isActive: 1 });

module.exports = mongoose.model('Apero', aperoSchema);