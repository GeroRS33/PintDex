const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true, sparse: true },
  address: { type: String, required: true },
  neighborhood: { type: String },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  openHours: { type: String },
  cheapestBeerPrice: { type: Number, required: true },
  friesPrice: { type: Number },
  category: { type: String },
  description: { type: String },
  isOpen: { type: Boolean, default: true },
  images: [{ type: String }],
  menuImages: [{ type: String }],
  ratings: {
    food: { type: Number, default: 0 },
    beerDrink: { type: Number, default: 0 },
    environment: { type: Number, default: 0 },
    price: { type: Number, default: 0 }
  },
  totalRating: { type: Number, default: 0 },
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Business', businessSchema);
