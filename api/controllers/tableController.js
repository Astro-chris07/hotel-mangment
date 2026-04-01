const { tables } = require('../data/mockDB');

const getTables = async (req, res) => {
  res.json(tables);
};

const createTable = async (req, res) => {
  const { number } = req.body;
  const exists = tables.find(t => t.number == number);
  if (exists) return res.status(400).json({ message: 'Table number already exists' });

  const newTable = { _id: 't' + Date.now(), number: Number(number), status: 'free' };
  tables.push(newTable);
  res.status(201).json(newTable);
};

const updateTableStatus = async (req, res) => {
  const { status } = req.body;
  const tableIndex = tables.findIndex(t => t._id === req.params.id);
  if (tableIndex === -1) return res.status(404).json({ message: 'Table not found' });

  tables[tableIndex].status = status || tables[tableIndex].status;
  res.json(tables[tableIndex]);
};

const deleteTable = async (req, res) => {
  const tableIndex = tables.findIndex(t => t._id === req.params.id);
  if (tableIndex === -1) return res.status(404).json({ message: 'Table not found' });

  tables.splice(tableIndex, 1);
  res.json({ message: 'Table removed' });
};

module.exports = { getTables, createTable, updateTableStatus, deleteTable };
