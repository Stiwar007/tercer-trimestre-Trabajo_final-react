const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');

router.post('/register', authController.register);

router.post('/register-admin', authController.registerAdmin);

router.post('/login', authController.login);

module.exports = router;