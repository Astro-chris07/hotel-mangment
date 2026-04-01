const mongoose = require('mongoose');

const TableSchema = new mongoose.Schema({
  number: {
    type: Number,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    enum: ['free', 'occupied'],
    default: 'free',
  },
}, { timestamps: true });

module.exports = mongoose.model('Table', TableSchema);
