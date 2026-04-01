const express = require('express');
const router = express.Router();
const { getMenus, createMenu, updateMenu, deleteMenu } = require('../controllers/menuController');
const { protect, admin } = require('../middleware/auth');

router.get('/', protect, getMenus);
router.post('/', protect, admin, createMenu);
router.put('/:id', protect, admin, updateMenu);
router.delete('/:id', protect, admin, deleteMenu);

module.exports = router;
