const mongoose = require('mongoose');

const videoProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  video: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Video',
    required: true
  },
  formation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Formation',
    default: null
  },
  watchDate: {
    type: Date,
    default: Date.now
  },
  progress: {
    type: Number, // Pourcentage de visionnage (0-100)
    default: 0
  },
  completed: {
    type: Boolean,
    default: false
  },
  nextUnlockTime: {
    type: Date, // Date à laquelle la prochaine vidéo sera débloquée
    default: null
  }
});

// Création d'un index composé pour éviter les doublons
videoProgressSchema.index({ user: 1, video: 1 }, { unique: true });

module.exports = mongoose.model('VideoProgress', videoProgressSchema);