const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Business = require('../models/Business');
const auth = require('../middleware/auth');

// @route   POST api/reviews
// @desc    Create or update a review
// @access  Private
router.post('/', auth, async (req, res) => {
  const { 
    businessId, 
    foodRating, 
    environmentRating, 
    beerDrinkRating, 
    priceRating, 
    optionalComment 
  } = req.body;

  try {
    const userId = req.user.id;

    // 1. Upsert the review
    let review = await Review.findOne({ userId, businessId });
    
    if (review) {
      // Update existing
      review.foodRating = foodRating;
      review.environmentRating = environmentRating;
      review.beerDrinkRating = beerDrinkRating;
      review.priceRating = priceRating;
      review.optionalComment = optionalComment;
      await review.save();
    } else {
      // Create new
      review = new Review({
        userId,
        businessId,
        foodRating,
        environmentRating,
        beerDrinkRating,
        priceRating,
        optionalComment
      });
      await review.save();
      
      // Add review reference to business if not already there
      await Business.findByIdAndUpdate(businessId, {
        $addToSet: { reviews: review._id }
      });
    }

    // 2. Recalculate business ratings
    const allReviews = await Review.find({ businessId });
    const count = allReviews.length;

    if (count > 0) {
      const sums = allReviews.reduce((acc, curr) => {
        acc.food += curr.foodRating;
        acc.env += curr.environmentRating;
        acc.drink += curr.beerDrinkRating;
        acc.price += curr.priceRating;
        return acc;
      }, { food: 0, env: 0, drink: 0, price: 0 });

      const averages = {
        food: parseFloat((sums.food / count).toFixed(1)),
        environment: parseFloat((sums.env / count).toFixed(1)),
        beerDrink: parseFloat((sums.drink / count).toFixed(1)),
        price: parseFloat((sums.price / count).toFixed(1))
      };

      const totalRating = parseFloat(((averages.food + averages.environment + averages.beerDrink + averages.price) / 4).toFixed(1));

      await Business.findByIdAndUpdate(businessId, {
        ratings: averages,
        totalRating: totalRating
      });
    }

    res.json({ message: 'Reseña guardada con éxito', review });
  } catch (err) {
    console.error('Error in POST /api/reviews:', err);
    res.status(500).send('Error en el servidor');
  }
});

// @route   GET api/reviews/business/:businessId
// @desc    Get all reviews and business info
// @access  Public
router.get('/business/:businessId', async (req, res) => {
  try {
    const business = await Business.findById(req.params.businessId);
    if (!business) {
      return res.status(404).json({ message: 'Local no encontrado' });
    }

    const reviews = await Review.find({ businessId: req.params.businessId })
      .populate('userId', 'name username')
      .sort({ createdAt: -1 });

    res.json({
      business,
      reviews: reviews || []
    });
  } catch (err) {
    console.error('Error in GET /api/reviews/business:', err);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Local no encontrado' });
    }
    res.status(500).send('Error en el servidor');
  }
});

// @route   GET api/reviews/me
// @desc    Get current user reviews
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user.id })
      .populate('businessId', 'name images category address')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    console.error('Error in GET /api/reviews/me:', err);
    res.status(500).send('Error en el servidor');
  }
});

// @route   PUT api/reviews/:id
// @desc    Update a review
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { 
    foodRating, 
    environmentRating, 
    beerDrinkRating, 
    priceRating, 
    optionalComment 
  } = req.body;

  try {
    let review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Reseña no encontrada' });

    // Verify ownership
    if (review.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'No autorizado' });
    }

    review.foodRating = foodRating;
    review.environmentRating = environmentRating;
    review.beerDrinkRating = beerDrinkRating;
    review.priceRating = priceRating;
    review.optionalComment = optionalComment;
    
    await review.save();

    // Recalculate business ratings
    const businessId = review.businessId;
    const allReviews = await Review.find({ businessId });
    const count = allReviews.length;

    if (count > 0) {
      const sums = allReviews.reduce((acc, curr) => {
        acc.food += curr.foodRating;
        acc.env += curr.environmentRating;
        acc.drink += curr.beerDrinkRating;
        acc.price += curr.priceRating;
        return acc;
      }, { food: 0, env: 0, drink: 0, price: 0 });

      const averages = {
        food: parseFloat((sums.food / count).toFixed(1)),
        environment: parseFloat((sums.env / count).toFixed(1)),
        beerDrink: parseFloat((sums.drink / count).toFixed(1)),
        price: parseFloat((sums.price / count).toFixed(1))
      };

      const totalRating = parseFloat(((averages.food + averages.environment + averages.beerDrink + averages.price) / 4).toFixed(1));

      await Business.findByIdAndUpdate(businessId, {
        ratings: averages,
        totalRating: totalRating
      });
    }

    res.json({ message: 'Reseña actualizada con éxito', review });
  } catch (err) {
    console.error('Error in PUT /api/reviews:', err);
    res.status(500).send('Error en el servidor');
  }
});

// @route   DELETE api/reviews/:id
// @desc    Delete a review
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Reseña no encontrada' });

    // Verify ownership
    if (review.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'No autorizado' });
    }

    const businessId = review.businessId;
    await review.deleteOne();

    // Remove review from business array
    await Business.findByIdAndUpdate(businessId, {
      $pull: { reviews: req.params.id }
    });

    // Recalculate business ratings
    const allReviews = await Review.find({ businessId });
    const count = allReviews.length;

    if (count > 0) {
      const sums = allReviews.reduce((acc, curr) => {
        acc.food += curr.foodRating;
        acc.env += curr.environmentRating;
        acc.drink += curr.beerDrinkRating;
        acc.price += curr.priceRating;
        return acc;
      }, { food: 0, env: 0, drink: 0, price: 0 });

      const averages = {
        food: parseFloat((sums.food / count).toFixed(1)),
        environment: parseFloat((sums.env / count).toFixed(1)),
        beerDrink: parseFloat((sums.drink / count).toFixed(1)),
        price: parseFloat((sums.price / count).toFixed(1))
      };

      const totalRating = parseFloat(((averages.food + averages.environment + averages.beerDrink + averages.price) / 4).toFixed(1));

      await Business.findByIdAndUpdate(businessId, {
        ratings: averages,
        totalRating: totalRating
      });
    } else {
      // No more reviews, reset ratings
      await Business.findByIdAndUpdate(businessId, {
        ratings: { food: 0, environment: 0, beerDrink: 0, price: 0 },
        totalRating: 0
      });
    }

    res.json({ message: 'Reseña eliminada con éxito' });
  } catch (err) {
    console.error('Error in DELETE /api/reviews:', err);
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;
