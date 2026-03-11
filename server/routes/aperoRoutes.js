const express = require('express');
const router = express.Router();
const aperoController = require('../controllers/aperoController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Routes publiques
router.get('/upcoming', aperoController.getUpcomingAperos);
router.get('/:id', aperoController.getAperoById);

// Routes utilisateur authentifié
router.post('/reserve', protect, aperoController.createReservationCheckout);
router.get('/user/reservations', protect, aperoController.getUserReservations);

// Routes admin
router.post('/', protect, adminOnly, aperoController.createApero);
router.put('/:id', protect, adminOnly, aperoController.updateApero);
router.delete('/:id', protect, adminOnly, aperoController.deleteApero);
router.get('/admin/dashboard', protect, adminOnly, aperoController.getAperosDashboard);
router.put('/:id', protect, adminOnly, aperoController.updateApero);

module.exports = router;