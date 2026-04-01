const { menus } = require('../data/mockDB');

const getMenus = async (req, res) => {
  res.json(menus);
};

const createMenu = async (req, res) => {
  const { name, price, category } = req.body;
  const newMenu = { _id: 'm' + Date.now(), name, price: Number(price), category };
  menus.push(newMenu);
  res.status(201).json(newMenu);
};

const updateMenu = async (req, res) => {
  const { name, price, category } = req.body;
  const menuIndex = menus.findIndex(m => m._id === req.params.id);
  if (menuIndex === -1) return res.status(404).json({ message: 'Menu item not found' });

  menus[menuIndex] = { ...menus[menuIndex], name: name || menus[menuIndex].name, price: price ? Number(price) : menus[menuIndex].price, category: category || menus[menuIndex].category };
  res.json(menus[menuIndex]);
};

const deleteMenu = async (req, res) => {
  const menuIndex = menus.findIndex(m => m._id === req.params.id);
  if (menuIndex === -1) return res.status(404).json({ message: 'Menu item not found' });

  menus.splice(menuIndex, 1);
  res.json({ message: 'Menu item removed' });
};

module.exports = { getMenus, createMenu, updateMenu, deleteMenu };
