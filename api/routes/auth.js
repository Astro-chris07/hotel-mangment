const express = require('express');
const router = express.Router();
const { loginUser, seedAdmin, getUsers } = require('../controllers/authController');
const { protect, admin } = require('../middleware/auth');

router.post('/login', loginUser);
router.post('/seed', seedAdmin); // Remove in production ideally
router.get('/users', protect, admin, getUsers);

module.exports = router;
