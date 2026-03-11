const mongoose = require('mongoose');

const formationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  thumbnailUrl: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['nutrition', 'manifestation', 'general'], // Ajout de 'general' à l'enum
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  videoCount: {
    type: Number,
    default: 0
  },
  duration: {
    type: String,
    default: "0h"
  },
  level: {
    type: String,
    enum: ['débutant', 'intermédiaire', 'avancé', 'tous niveaux'],
    default: 'tous niveaux'
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  isSequential: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Formation', formationSchema);