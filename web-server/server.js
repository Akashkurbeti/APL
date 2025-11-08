// server.js

// 1. Import the 'http' module, which is built-in to Node.js
const http = require('http');

// 2. Define a hostname and port for your server
const hostname = '127.0.0.1'; // This is 'localhost'
const port = 3000;             // A common port for development

// 3. Create the server
// The createServer method takes a function that runs every time
// a request (req) is received from a browser.
// We send back a response (res).
const server = http.createServer((req, res) => {
  
  // 4. Set the response status code and content type
  res.statusCode = 200; // '200' means 'OK'
  res.setHeader('Content-Type', 'text/html'); // Tell the browser we are sending HTML
  
  // 5. Write the response body and end the response
  res.end('<h1>Hello, World!</h1><p>This is my first web-based Node.js application.</p>');
});

// 6. Start the server
// The server.listen method tells the server to start "listening"
// for requests on the port and hostname we defined.
server.listen(port, hostname, () => {
  // This callback function runs once the server is successfully running
  console.log(`Server running at http://${hostname}:${port}/`);
});