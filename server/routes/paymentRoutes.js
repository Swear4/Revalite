const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Routes publiques
router.post('/create-checkout-session', protect, paymentController.createCheckoutSession);
router.post('/create-formation-checkout', protect, paymentController.createFormationCheckout);
router.post('/webhook', express.raw({ type: 'application/json' }), paymentController.handleWebhook);

// Routes d'administration
router.get('/dashboard', protect, adminOnly, paymentController.getRevenueDashboard);
router.post('/refund', protect, adminOnly, paymentController.createRefund);

module.exports = router;