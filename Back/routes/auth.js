const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Register
router.post('/register', async (req, res) => {
  console.log('--- REGISTER ATTEMPT ---');
  console.log('Request Body:', JSON.stringify(req.body, null, 2));
  
  const { name, nombre, apellido, lastName, username, cedula, email, password, role } = req.body;
  
  try {
    // 1. Critical fields validation
    if (!email || !password) {
      console.log('❌ Missing email or password');
      return res.status(400).json({ message: 'Email y contraseña son requeridos' });
    }

    // 2. Check duplicate email
    let user = await User.findOne({ email });
    if (user) {
      console.log('❌ Email already exists:', email);
      return res.status(400).json({ message: 'El email ya está registrado' });
    }

    // 3. Robust name construction
    const fallbackName = email.split("@")[0];
    const composedName = `${nombre || ""} ${apellido || ""}`.trim();
    
    const finalName = name || username || composedName || fallbackName;
    
    console.log('Computed finalName:', `"${finalName}"`);

    // 4. Username uniqueness
    if (username) {
      let userByUsername = await User.findOne({ username });
      if (userByUsername) {
        console.log('❌ Username already exists:', username);
        return res.status(400).json({ message: 'El nombre de usuario ya está en uso' });
      }
    }

    // 5. Prepare and save user
    const userData = {
      email,
      password,
      role: role || 'client',
      name: finalName,
      lastName: lastName || apellido || undefined,
      username: username || undefined,
      cedula: cedula || undefined
    };

    user = new User(userData);

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();
    console.log('✅ User registered successfully:', user.email);

    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET || 'secretkey123',
      { expiresIn: '5 days' },
      (err, token) => {
        if (err) throw err;
        res.json({ 
          token, 
          user: { 
            id: user.id, 
            name: user.name, 
            lastName: user.lastName,
            username: user.username,
            email: user.email, 
            role: user.role,
            cedula: user.cedula
          } 
        });
      }
    );
  } catch (err) {
    console.error('❌ Error in /register:', err);
    res.status(500).json({ 
      message: 'Error en el servidor al registrar usuario',
      error: err.message 
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Credenciales inválidas (email)' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Credenciales inválidas (password)' });
    }

    console.log('✅ User logged in successfully:', user.email);

    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET || 'secretkey123',
      { expiresIn: '5 days' },
      (err, token) => {
        if (err) throw err;
        res.json({ 
          token, 
          user: { 
            id: user.id, 
            name: user.name, 
            lastName: user.lastName,
            username: user.username,
            email: user.email, 
            role: user.role,
            cedula: user.cedula
          } 
        });
      }
    );
  } catch (err) {
    console.error('❌ Error in /login:', err);
    res.status(500).json({ 
      message: 'Error en el servidor al iniciar sesión',
      error: err.message 
    });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;
