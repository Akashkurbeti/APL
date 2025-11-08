// app.js

// 1. Import Express
const express = require('express');

// 2. Create an Express application
const app = express();

// 3. Define the port
const port = 3000;

// --- Demonstrating RESPONSES (res) ---

// Route 1: The homepage (/)
// res.send() - Sends a string, HTML, or JSON as a response.
app.get('/', (req, res) => {
  res.send('<h1>Welcome to the Express Demo</h1><p>This is the homepage.</p>');
});

// Route 2: An /about page
// res.send() can also send plain text.
app.get('/about', (req, res) => {
  res.send('This is a simple text response for the /about page.');
});

// Route 3: Sending JSON data
// res.json() - Automatically sends a JSON response.
app.get('/api/user', (req, res) => {
  const userData = {
    id: 1,
    name: 'Sajid',
    experiment: 10
  };
  res.json(userData);
});

// Route 4: Sending a status code
// res.status() - Sets the HTTP status code.
app.get('/notfound', (req, res) => {
  res.status(404).send('Error 404: Page Not Found');
});

// --- Demonstrating REQUESTS (req) ---

// Route 5: Using URL Parameters (req.params)
// :name is a "parameter". Express will store its value in req.params.name
app.get('/hello/:name', (req, res) => {
  const name = req.params.name;
  res.send(`Hello, ${name}! Your name was in the URL.`);
});

// Route 6: Using Query Strings (req.query)
// Test this with: /search?q=nodejs&location=kolhapur
app.get('/search', (req, res) => {
  const query = req.query.q;
  const location = req.query.location;
  res.send(`You searched for "${query}" in "${location}".`);
});

// --- 4. Start the server ---
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});