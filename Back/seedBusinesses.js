require('dotenv').config();
const mongoose = require('mongoose');
const Business = require('./models/Business');

const mongoURI = process.env.MONGO_URI;

const businesses = [
  {
    slug: "oso-pardo",
    name: "Oso Pardo",
    address: "Obligado 1317, Pocitos, Montevideo",
    neighborhood: "Pocitos",
    category: "Cervecería",
    coordinates: { lat: -34.9127, lng: -56.1518 },
    openHours: "Dom a Miér 19:00–01:00 · Jue 19:00–02:00 · Vie y Sáb 19:00–03:00",
    cheapestBeerPrice: 260,
    friesPrice: 320,
    description: "Cervecería artesanal con burgers, birra de la casa y ambiente nocturno joven.",
    images: ["/assets/places/bar_05_place_01.jpg", "/assets/places/bar_05_place_02.jpg"],
    menuImages: ["/assets/menus/bar_05_menu_01.jpg"],
    ratings: { food: 4.6, environment: 4.5, beerDrink: 4.8, price: 4.0 },
    totalRating: 4.5,
    isOpen: true
  },
  {
    slug: "mbc-punta-carretas",
    name: "MBC Punta Carretas",
    address: "Solano García 2576, Punta Carretas, Montevideo",
    neighborhood: "Punta Carretas",
    category: "Cervecería",
    coordinates: { lat: -34.9196, lng: -56.1562 },
    openHours: "Martes a Domingo 12:00–00:00 · Lunes cerrado",
    cheapestBeerPrice: 290,
    friesPrice: 340,
    description: "Cervecería moderna con ambiente social, comida rápida y variedad de cervezas.",
    images: ["/assets/places/bar_06_place_01.jpg", "/assets/places/bar_06_place_02.jpg"],
    menuImages: ["/assets/menus/bar_06_menu_01.jpg"],
    ratings: { food: 4.2, environment: 4.3, beerDrink: 4.7, price: 3.8 },
    totalRating: 4.3,
    isOpen: true
  },
  {
    slug: "mbc-ombu",
    name: "MBC Ombú",
    address: "Bulevar España 2614, Punta Carretas, Montevideo",
    neighborhood: "Punta Carretas",
    category: "Cervecería",
    coordinates: { lat: -34.9122, lng: -56.1591 },
    openHours: "Lunes a Sábado 18:00–23:30",
    cheapestBeerPrice: 290,
    friesPrice: 340,
    description: "Beer garden con mesas comunitarias, cerveza artesanal y ambiente informal.",
    images: ["/assets/places/bar_07_place_01.jpg", "/assets/places/bar_07_place_02.jpg"],
    menuImages: ["/assets/menus/bar_07_menu_01.jpg"],
    ratings: { food: 4.1, environment: 4.4, beerDrink: 4.6, price: 3.9 },
    totalRating: 4.3,
    isOpen: true
  },
  {
    slug: "cordon-beer-pocitos",
    name: "Cordón Beer Pocitos",
    address: "Pte. Gral. Oscar Gestido 2690, Pocitos, Montevideo",
    neighborhood: "Pocitos",
    category: "Cervecería",
    coordinates: { lat: -34.9089, lng: -56.1517 },
    openHours: "Lun y Mar 19:00–01:00 · Mié 17:00–01:00 · Jue a Sáb 17:00–02:00 · Dom 17:00–01:00",
    cheapestBeerPrice: 220,
    friesPrice: 280,
    description: "Cervecería informal para grupos, after office y salida nocturna.",
    images: ["/assets/places/bar_08_place_01.jpg", "/assets/places/bar_08_place_02.jpg"],
    menuImages: ["/assets/menus/bar_08_menu_01.jpg"],
    ratings: { food: 4.0, environment: 4.4, beerDrink: 4.5, price: 4.4 },
    totalRating: 4.3,
    isOpen: true
  },
  {
    slug: "cordon-beer-cordon",
    name: "Cordón Beer Cordón",
    address: "Dr. Joaquín Requena y Rodó, Cordón, Montevideo",
    neighborhood: "Cordón",
    category: "Cervecería",
    coordinates: { lat: -34.9028, lng: -56.1708 },
    openHours: "Lunes a Sábado 19:00–02:00 · Domingo 19:00–00:00",
    cheapestBeerPrice: 220,
    friesPrice: 280,
    description: "Cervecería de barrio con ambiente distendido y foco en cerveza artesanal.",
    images: ["/assets/places/bar_09_place_01.jpg", "/assets/places/bar_09_place_02.jpg"],
    menuImages: ["/assets/menus/bar_09_menu_01.jpg"],
    ratings: { food: 4.0, environment: 4.2, beerDrink: 4.5, price: 4.5 },
    totalRating: 4.3,
    isOpen: true
  },
  {
    slug: "si-pinta-pinta",
    name: "Si Pinta, Pinta",
    address: "Pte. Gral. Oscar Gestido 2648, Pocitos, Montevideo",
    neighborhood: "Pocitos",
    category: "Cervecería",
    coordinates: { lat: -34.9087, lng: -56.1526 },
    openHours: "Lunes a Sábado 19:00–02:00",
    cheapestBeerPrice: 240,
    friesPrice: 300,
    description: "Cervecería de Pocitos con buena música, cerveza artesanal y comida para compartir.",
    images: ["/assets/places/bar_10_place_01.jpg", "/assets/places/bar_10_place_02.jpg"],
    menuImages: ["/assets/menus/bar_10_menu_01.jpg"],
    ratings: { food: 4.3, environment: 4.5, beerDrink: 4.6, price: 4.2 },
    totalRating: 4.4,
    isOpen: true
  },
  {
    slug: "silver-cantina",
    name: "Silver Cantina",
    address: "Jaime Zudáñez 2733, Pocitos, Montevideo",
    neighborhood: "Pocitos",
    category: "Bar",
    coordinates: { lat: -34.9102, lng: -56.1512 },
    openHours: "Dom a Mié 20:00–00:00 · Jue a Sáb 20:00–02:00",
    cheapestBeerPrice: 250,
    friesPrice: 310,
    description: "Cantina nocturna con pool, pizzas, birras y comida para compartir.",
    images: ["/assets/places/bar_11_place_01.jpg", "/assets/places/bar_11_place_02.jpg"],
    menuImages: ["/assets/menus/bar_11_menu_01.jpg"],
    ratings: { food: 4.4, environment: 4.6, beerDrink: 4.3, price: 4.1 },
    totalRating: 4.4,
    isOpen: true
  },
  {
    slug: "obra-carrasco",
    name: "Obra",
    address: "Gabriel Otero 6437 esq. Cambará, Carrasco, Montevideo",
    neighborhood: "Carrasco",
    category: "Restaurante",
    coordinates: { lat: -34.8795, lng: -56.0586 },
    openHours: "Lunes y Domingo 09:00–20:00 · Martes a Sábado 09:00–00:00",
    cheapestBeerPrice: 280,
    friesPrice: 360,
    description: "Multiespacio gastronómico en Carrasco con propuestas de comida, café y ambiente relajado.",
    images: ["/assets/places/bar_12_place_01.jpg", "/assets/places/bar_12_place_02.jpg"],
    menuImages: ["/assets/menus/bar_12_menu_01.jpg"],
    ratings: { food: 4.5, environment: 4.7, beerDrink: 4.1, price: 3.7 },
    totalRating: 4.3,
    isOpen: true
  }
];

const seedBusinesses = async () => {
  try {
    if (!mongoURI) {
      throw new Error('MONGO_URI no está definido en el archivo .env');
    }

    await mongoose.connect(mongoURI);
    console.log('✅ Conectado a MongoDB para cargar locales');

    for (const biz of businesses) {
      const result = await Business.findOneAndUpdate(
        { slug: biz.slug },
        biz,
        { upsert: true, returnDocument: 'after', includeResultMetadata: true, runValidators: true }
      );

      if (result.lastErrorObject && result.lastErrorObject.updatedExisting) {
        console.log(`[ACTUALIZADO] ${biz.name} (${biz.slug})`);
      } else {
        console.log(`[CREADO] ${biz.name} (${biz.slug})`);
      }
    }

    console.log('\n✅ Proceso de carga finalizado con éxito');
    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Error durante la carga:', err);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedBusinesses();
