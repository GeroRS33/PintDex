const express = require('express');
const router = express.Router();
const Business = require('../models/Business');

// Get all businesses
router.get('/', async (req, res) => {
  try {
    const businesses = await Business.find();
    res.json(businesses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

// Get single business
router.get('/:id', async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) {
      return res.status(404).json({ message: 'Bar no encontrado' });
    }
    res.json(business);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Bar no encontrado' });
    }
    res.status(500).send('Error en el servidor');
  }
});

// Get ranking (simple sort by overall rating)
router.get('/ranking/top', async (req, res) => {
  try {
    const topBusinesses = await Business.find().sort({ 'ratings.overall': -1 }).limit(5);
    res.json(topBusinesses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;
