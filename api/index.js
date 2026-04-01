const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for Vercel deployment simplicity, restrict in production
}));
app.use(express.json());

// Load Routes
const authRoutes = require('./routes/auth');
const tableRoutes = require('./routes/tables');
const menuRoutes = require('./routes/menus');
const orderRoutes = require('./routes/orders');

// Define Routes
app.use('/api/auth', authRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/menus', menuRoutes);
app.use('/api/orders', orderRoutes);

// Root route for API health check
app.get('/api', (req, res) => {
  res.json({ message: 'Restaurant Management API is running...' });
});

// Handle 404
app.use((req, res, next) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

// Generic Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;

// Export for Vercel serverless functions, or listen for local dev
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
