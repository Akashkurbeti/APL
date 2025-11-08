// 1. Import the 'useState' hook from React
import React, { useState } from 'react';

function SimpleForm() {
  // 2. Create a state variable to hold all form data
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    message: ''
  });

  // 3. Create a handler for ALL input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    // Update the state object, keeping old values
    // and only changing the one that was typed into
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // 4. Create a handler for the form submission
  const handleSubmit = (event) => {
    // IMPORTANT: Prevents the page from reloading!
    event.preventDefault();

    // You can now access all the data
    alert(`Form submitted!
      Username: ${formData.username}
      Email: ${formData.email}
      Message: ${formData.message}
    `);

    // In a real app, you would send 'formData' to your server
    // e.g., using fetch() to your Express POST route
  };

  // 5. Return the JSX (HTML-like) code for the form
  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: '300px' }}>
      <h2>React Form</h2>

      <div>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username" // Must match the state key
          value={formData.username} // Controlled by state
          onChange={handleChange} // Updates state
        />
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email" // Must match the state key
          value={formData.email} // Controlled by state
          onChange={handleChange} // Updates state
        />
      </div>

      <div>
        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message" // Must match the state key
          value={formData.message} // Controlled by state
          onChange={handleChange} // Updates state
        />
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default SimpleForm;