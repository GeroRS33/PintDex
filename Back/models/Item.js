const mongoose = require('mongoose');

// Definimos la estructura de los datos que vamos a guardar
const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Exportamos el modelo para poder usarlo en index.js
module.exports = mongoose.model('Item', itemSchema);
