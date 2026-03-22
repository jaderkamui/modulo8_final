const express = require('express');
const router = express.Router();
const { verificarTokenVista } = require('../middleware/auth');
const viewController = require('../controllers/viewController');

router.get('/', viewController.renderHome);
router.get('/register', viewController.renderRegister);
router.get('/login', viewController.renderLogin);
router.get('/dashboard', verificarTokenVista, viewController.renderDashboard);
router.get('/logout', viewController.logout);

module.exports = router;