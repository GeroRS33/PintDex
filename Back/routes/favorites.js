const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Favorite = require('../models/Favorite');

// Get user's favorites
router.get('/', auth, async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id }).populate('business');
    res.json(favorites);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

// Add a favorite
router.post('/:businessId', auth, async (req, res) => {
  try {
    const existingFav = await Favorite.findOne({
      user: req.user.id,
      business: req.params.businessId
    });

    if (existingFav) {
      return res.status(400).json({ message: 'El bar ya está en favoritos' });
    }

    const newFav = new Favorite({
      user: req.user.id,
      business: req.params.businessId
    });

    const fav = await newFav.save();
    res.json(fav);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

// Remove a favorite
router.delete('/:businessId', auth, async (req, res) => {
  try {
    const favorite = await Favorite.findOne({
      user: req.user.id,
      business: req.params.businessId
    });

    if (!favorite) {
      return res.status(404).json({ message: 'Favorito no encontrado' });
    }

    await favorite.deleteOne();
    res.json({ message: 'Favorito eliminado' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;
