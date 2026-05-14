require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
// Use MONGO_URI from .env if available, otherwise fallback to local dev DB
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/proyecto_web';

mongoose.connect(mongoURI)
  .then(() => {
    console.log('✅ Conectado a MongoDB con éxito');
  })
  .catch((err) => {
    console.error('❌ Error al conectar a MongoDB:', err);
  });

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/businesses', require('./routes/businesses'));
app.use('/api/favorites', require('./routes/favorites'));
app.use('/api/reviews', require('./routes/reviews'));

// Base route for testing
app.get('/', (req, res) => {
  res.send('¡API de PintDex funcionando y base de datos conectada!');
});

// Start the server
app.listen(port, () => {
  console.log(`🚀 Servidor del Backend corriendo en http://localhost:${port}`);
});
