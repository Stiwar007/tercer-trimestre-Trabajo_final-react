const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect } = require('../middlewares/auth.middleware');
const { authorizeAdmin } = require('../middlewares/role.middleware');

router.get('/', protect, authorizeAdmin, userController.getUsers);
router.get('/:id', protect, authorizeAdmin, userController.getUserById);

module.exports = router;

