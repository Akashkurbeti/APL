// app.js

// 1. Import the built-in 'http' module
const http = require('http');

// 2. Define the host and port
const hostname = '127.0.0.1'; // 'localhost'
const port = 3001; // Using a different port (like 3001) just in case

// 3. Create the server
// The createServer method takes a callback function that
// runs for every single request the server receives.
const server = http.createServer((req, res) => {
  
  // 'req' (request) is all the info from the user's browser
  // 'res' (response) is what we send back

  // We can check which URL the user visited
  if (req.url === '/') {
    // Send a '200 OK' status and HTML content
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.end('<h1>Welcome to the Homepage</h1><p>You are at /</p>');
  } 
  else if (req.url === '/about') {
    // Send a response for the /about page
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('This is the About Page for Experiment 8.');
  } 
  else {
    // Send a '404 Not Found' for any other URL
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain');
    res.end('404 Not Found');
  }
});

// 4. Start the server and listen for connections
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
  console.log('Test it by visiting http://localhost:3001/ and http://localhost:3001/about');
});