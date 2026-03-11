const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  // Support pour différents types de sources
  sourceType: {
    type: String,
    enum: ['youtube', 'upload', 'url'],
    default: 'youtube'
  },
  url: {
    type: String,
    required: true
  },
  // Pour les fichiers uploadés
  filename: {
    type: String,
    default: null
  },
  fileSize: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number, // en secondes
    default: 0
  },
  thumbnailUrl: {
    type: String,
    required: true
  },
  // Miniature personnalisée uploadée
  customThumbnail: {
    type: String,
    default: null
  },
  tags: {
    type: [String],
    default: []
  },
  category: {
    type: String,
    enum: ['nutrition', 'manifestation', 'general'],
    default: 'general'
  },
  type: {
    type: String,
    enum: ['free', 'premium_monthly', 'formation_paid'],
    default: 'free'
  },
  views: {
    type: Number,
    default: 0
  },
  formation_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Formation',
    default: null
  },
  unlock_delay: {
    type: Number,
    default: 0
  },
  order: {
    type: Number,
    default: 0
  },
  price: {
    type: Number,
    default: 0
  },
  premium: {
    type: Boolean,
    default: false
  },
  // Statut de processing
  processing: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Video', videoSchema);