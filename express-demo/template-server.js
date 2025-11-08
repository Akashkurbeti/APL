const express = require('express');
const app = express();
const port = 3000;

// 1. Set the "view engine" to EJS
// This tells Express to use EJS for rendering.
app.set('view engine', 'ejs');

// 2. Define the main route
app.get('/', (req, res) => {
  // 3. Create a data object to pass to the template
  const data = {
    username: "CodeMaster",
    user: {
      firstName: "Sajid",
      lastName: "Sayyad",
      email: "sajidsayyad1425@gmail.com"
    },
    skills: ["Node.js", "Express", "React", "JavaScript"],
    isAdmin: true
  };

  // 4. Render the template
  // res.render() tells Express to:
  //   a) Find 'profile.ejs' in the 'views' folder.
  //   b) "Render" it (combine it with the 'data' object).
  //   c) Send the final HTML to the browser.
  res.render('profile', data);
});

// A simple route for comparison
app.get('/simple', (req, res) => {
  res.send('This is just plain text, not a template.');
});

// 5. Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});