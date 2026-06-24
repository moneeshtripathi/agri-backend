const pool = require('../config/db');

exports.uploadCrop = async (req, res) => {
  if (req.user.role !== 'farmer') return res.status(403).json({ error: 'Only farmers can list crops.' });
  const { name, quantity, price_per_kg, description } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO crops (farmer_id, name, quantity, price_per_kg, description) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.user.id, name, quantity, price_per_kg, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCrops = async (req, res) => {
  try {
    const result = await pool.query('SELECT crops.*, users.name as farmer_name FROM crops JOIN users ON crops.farmer_id = users.id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};