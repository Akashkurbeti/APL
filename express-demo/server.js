// 1. Import Express
const express = require('express');

// 2. Create an Express application
const app = express();
const PORT = 3000;

// 3. Add Middleware
// This middleware is crucial for POST requests.
// It parses incoming JSON payloads.
app.use(express.json());
// It parses incoming URL-encoded payloads (from HTML forms).
app.use(express.urlencoded({ extended: true }));

// A simple in-memory "database" for our demo
let users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
];

//===========================
//  GET Routes
//===========================

/**
 * @route   GET /
 * @desc    Serves the main HTML page with a form
 */
app.get('/', (req, res) => {
    // Send back an HTML string
    res.send(`
        <h1>Welcome to the Express GET/POST Demo</h1>
        
        <h2>Test Form POST (Type: x-www-form-urlencoded)</h2>
        <form action="/submit-form" method="POST">
            <div>
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
            </div>
            <div style="margin-top: 10px;">
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>
            </div>
            <button type="submit" style="margin-top: 10px;">Submit User</button>
        </form>
        
        <hr>
        
        <h2>Test API GET</h2>
        <p>Click to see all users: <a href="/api/users">/api/users</a></p>
        
        <h2>Test API POST (Type: application/json)</h2>
        <p>Use a tool like Postman or curl to send a POST request to <code>/api/users</code>.</p>
        <p><strong>Example curl command:</strong></p>
        <pre>
curl -X POST http://localhost:3000/api/users \\
     -H "Content-Type: application/json" \\
     -d '{"name":"Charlie", "email":"charlie@example.com"}'
        </pre>
    `);
});

/**
 * @route   GET /api/users
 * @desc    Returns all users as JSON
 */
app.get('/api/users', (req, res) => {
    res.json(users);
});

//===========================
//  POST Routes
//===========================

/**
 * @route   POST /submit-form
 * @desc    Handles data from the HTML form
 */
app.post('/submit-form', (req, res) => {
    // The 'express.urlencoded' middleware parses the form data
    // and makes it available on req.body
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).send('Name and email are required.');
    }

    const newUser = {
        id: users.length + 1, // Simple ID generation
        name: name,
        email: email
    };

    // Add the new user to our "database"
    users.push(newUser);

    console.log('Form data received:', newUser);

    // Redirect the user back to the homepage
    res.redirect('/');
});

/**
 * @route   POST /api/users
 * @desc    Handles JSON data to create a new user
 */
app.post('/api/users', (req, res) => {
    // The 'express.json' middleware parses the JSON body
    // and makes it available on req.body
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required.' });
    }

    const newUser = {
        id: users.length + 1,
        name: name,
        email: email
    };

    // Add the new user
    users.push(newUser);

    console.log('JSON data received:', newUser);

    // Send back the new user with a 201 (Created) status
    res.status(201).json(newUser);
});


// 4. Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});