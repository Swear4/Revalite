const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Routes publiques
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

// Routes protégées
router.get('/profile', protect, authController.getProfile);
router.post('/upgrade', protect, authController.upgradeToPremium);
router.put('/settings', protect, authController.updateSettings);
router.post('/change-password', protect, authController.changePassword);
router.delete('/account', protect, authController.deleteAccount);

// Route legacy
router.get('/me', protect, authController.getUserProfile);

module.exports = router;