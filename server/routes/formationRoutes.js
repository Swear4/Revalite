const express = require('express');
const router = express.Router();
const formationController = require('../controllers/formationController');
const { protect, optionalAuth, adminOnly } = require('../middleware/authMiddleware');

// Routes publiques avec authentification optionnelle
router.get('/', optionalAuth, formationController.getFormations);
router.get('/:id', optionalAuth, formationController.getFormation);

// Routes d'administration (protégées)
router.post('/', protect, adminOnly, formationController.createFormation);
router.put('/:id', protect, adminOnly, formationController.updateFormation);
router.delete('/:id', protect, adminOnly, formationController.deleteFormation);

module.exports = router;