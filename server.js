const express = require('express');
const path = require('path');

const app = express();

// Gets the port and greeting from environment variables.
const PORT = process.env.PORT || 3000;
const GREETING = process.env.APP_GREETING || 'Welcome to My Dashboard!';

// Stores dashboard items in memory.
let items = [];

// Parses incoming JSON requests.
app.use(express.json());

// Logs incoming requests.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serves the dashboard frontend.
app.use(express.static(path.join(__dirname, 'public')));

// GET endpoint: Retrieves dashboard items.
app.get('/api/items', (req, res) => {
  res.json({
    message: GREETING,
    items: items
  });
});

// POST endpoint: Adds a new dashboard item.
app.post('/api/items', (req, res) => {
  const { name, email, color } = req.body;

  // Validates the submitted information.
  if (!name || !email || !color) {
    return res.status(400).json({
      error: 'Please provide a name, email, and favorite color.'
    });
  }

  const newItem = {
    id: Date.now(),
    name,
    email,
    color
  };

  items.push(newItem);

  res.status(201).json({
    message: 'Profile successfully added!',
    item: newItem
  });
});

// Starts the Express server.
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(GREETING);
});