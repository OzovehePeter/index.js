require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('My week2 Assignment');
});

// Create user route
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    res.json({
        message: "User created successfully",
        user: { name, email }
    });
});

// Get user by ID route
app.get(`/user/:id`, (req, res) => {
    const userId = req.params.id;
    res.send(`User ${userId}: profile`);
});


// Start server
app.listen(PORT, () => {
    console.log('Server is running on ${PORT}');
});