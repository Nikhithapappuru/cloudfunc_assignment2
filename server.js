

require('dotenv').config();

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error('Error: JWT_SECRET is not set in .env file');
  process.exit(1);
}

const users = []; 

app.get('/', (req, res) => {
  res.send('JWT Auth Server is running');
});

app.get('/register', async (req, res) => {
  const { email, password } = req.query;

  if (!email || !password) {
    return res.status(400).send('Email and password are required');
  }

  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(400).send('Email already registered');
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({ email, password: hashedPassword });

    return res.send('User registered successfully');
  } catch (error) {
    console.error('Error in /register:', error);
    return res.status(500).send('Internal server error');
  }
});

app.get('/login', async (req, res) => {
  const { email, password } = req.query;

  if (!email || !password) {
    return res.status(400).send('Email and password are required');
  }

  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(400).send('Invalid email or password');
  }

  try {
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).send('Invalid email or password');
    }

    const token = jwt.sign(
      { email: user.email },   
      JWT_SECRET,             
      { expiresIn: '10m' }     
    );

   
    return res.send(token);
  } catch (error) {
    console.error('Error in /login:', error);
    return res.status(500).send('Internal server error');
  }
});

app.get('/invoke', (req, res) => {
  const { token } = req.query;

  if (!token) {
    return res.status(401).send('Access denied');
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    return res.send('Function invoked successfully');
  } catch (error) {
    return res.status(401).send('Access denied');
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`JWT token expiry: 10 minutes`);
});
