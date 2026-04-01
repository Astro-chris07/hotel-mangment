const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./api/models/User');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant');
    console.log('Connected to MongoDB');

    const adminExists = await User.findOne({ username: 'admin' });
    if (adminExists) {
      console.log('Admin user already exists!');
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      await User.create({
        name: 'System Admin',
        username: 'admin',
        password: hashedPassword,
        role: 'Admin',
      });
      console.log('Admin user seeded: admin / admin123');
    }

    const waiterExists = await User.findOne({ username: 'waiter' });
    if (waiterExists) {
      console.log('Waiter user already exists!');
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('waiter123', salt);

      await User.create({
        name: 'John Waiter',
        username: 'waiter',
        password: hashedPassword,
        role: 'Waiter',
      });
      console.log('Waiter user seeded: waiter / waiter123');
    }

    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedAdmin();
