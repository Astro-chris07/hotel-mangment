const { users } = require('../data/mockDB');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '30d' });
};

const loginUser = async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  
  if (user && user.password === password) {
    res.json({
      _id: user._id,
      name: user.name,
      username: user.username,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

const seedAdmin = async (req, res) => {
  res.status(200).json({ message: 'Disabled for demo mode' });
};

const getUsers = async (req, res) => {
  res.json(users);
}

module.exports = { loginUser, seedAdmin, getUsers };
