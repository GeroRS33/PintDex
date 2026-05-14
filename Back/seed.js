require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Business = require('./models/Business');

const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/proyecto_web';

const seedDatabase = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('✅ Conectado a MongoDB para seed');

    // Clear existing
    await User.deleteMany({});
    await Business.deleteMany({});

    // Create users
    const salt = await bcrypt.genSalt(10);
    const hashedClientPassword = await bcrypt.hash('cliente123', salt);
    const hashedOwnerPassword = await bcrypt.hash('dueño123', salt);

    const client = new User({
      name: 'Cliente Test',
      email: 'cliente@test.com',
      password: hashedClientPassword,
      role: 'client'
    });

    const owner = new User({
      name: 'Dueño Test',
      email: 'dueno@test.com',
      password: hashedOwnerPassword,
      role: 'owner'
    });

    await client.save();
    await owner.save();
    console.log('✅ Usuarios de test creados');

    // Create bar 1: Cervecería
    const bar1 = new Business({
      name: 'Mala Fama',
      address: 'Maldonado 1920, Montevideo',
      neighborhood: 'Palermo',
      coordinates: {
        lat: -34.9095,
        lng: -56.1738
      },
      openHours: '18:00 - 02:00',
      cheapestBeerPrice: 180,
      friesPrice: 280,
      images: ['/assets/places/bar_01_place_01.jpg'],
      menuImages: ['/assets/menus/bar_01_menu_01.jpg'],
      ratings: { food: 4.2, beerDrink: 4.5, environment: 4.3, price: 4.0 },
      totalRating: 4.25,
      category: 'Cervecería',
      owner: owner._id
    });

    // Create bar 2: Bar
    const bar2 = new Business({
      name: 'Bar Tasende',
      address: 'Ciudadela 1182, Montevideo',
      neighborhood: 'Ciudad Vieja',
      coordinates: {
        lat: -34.9061,
        lng: -56.2005
      },
      openHours: '12:00 - 23:00',
      cheapestBeerPrice: 120,
      friesPrice: 220,
      images: ['/assets/places/bar_01_place_02.jpg'],
      menuImages: ['/assets/menus/bar_01_menu_02.jpg'],
      ratings: { food: 4.5, beerDrink: 4.0, environment: 4.6, price: 4.5 },
      totalRating: 4.4,
      category: 'Bar',
      owner: owner._id
    });

    // Create bar 3: Restaurante
    const bar3 = new Business({
      name: 'Tandory',
      address: 'Libertad 2851, Montevideo',
      neighborhood: 'Pocitos',
      coordinates: {
        lat: -34.9085,
        lng: -56.1495
      },
      openHours: '20:00 - 00:00',
      cheapestBeerPrice: 250,
      friesPrice: 320,
      images: ['/assets/places/bar_01_place_03.jpg'],
      menuImages: ['/assets/menus/bar_01_menu_01.jpg'],
      ratings: { food: 4.8, beerDrink: 4.2, environment: 4.7, price: 3.5 },
      totalRating: 4.3,
      category: 'Restaurante',
      owner: owner._id
    });

    await bar1.save();
    await bar2.save();
    await bar3.save();
    console.log('✅ Locales de test creados');

    mongoose.connection.close();
    console.log('✅ Seed completado con éxito');
  } catch (err) {
    console.error('❌ Error en seed:', err);
    mongoose.connection.close();
  }
};

seedDatabase();
