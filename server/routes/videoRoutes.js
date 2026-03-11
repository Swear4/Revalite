const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const { protect, optionalAuth, adminOnly } = require('../middleware/authMiddleware');

// Routes publiques avec authentification optionnelle
router.get('/', optionalAuth, videoController.getVideos);
router.get('/stream/:filename', videoController.streamVideo);
router.get('/:id', optionalAuth, videoController.getVideo);

// Routes pour les vidéos dans une formation
router.get('/formation/:formationId', protect, videoController.getVideosByFormation);

// Route pour marquer une vidéo comme terminée
router.post('/:id/complete', protect, videoController.completeVideo);

// Routes d'administration (protégées)
router.post('/', protect, adminOnly, videoController.createVideo);
router.post('/upload', protect, adminOnly, videoController.uploadVideoFile);
router.put('/:id', protect, adminOnly, videoController.updateVideo);
router.delete('/:id', protect, adminOnly, videoController.deleteVideo);

module.exports = router;