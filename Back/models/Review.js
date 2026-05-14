const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  businessId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Business', 
    required: true 
  },
  foodRating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  environmentRating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  beerDrinkRating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  priceRating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  optionalComment: { 
    type: String, 
    required: false 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Ensure a user can only leave one review per business
reviewSchema.index({ userId: 1, businessId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
