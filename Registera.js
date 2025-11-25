const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb+srv://hamzaregister:hamzaregister12@cluster0.mr9gi.mongodb.net/registrationDB")
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.log(err));

// Schema
const registrationSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const Registration = mongoose.model('Registration', registrationSchema);

// Routes
app.get('/', (req, res) => {
    res.send('Welcome to Registration API');
});

app.post('/register', async (req, res) => {
    console.log("Received Data:", req.body);
    const { name, email, password } = req.body;
    console.log("Received Data:", req.body);

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please provide all fields' });
    }

    const newUser = new Registration({ name, email, password });
    try {
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (err) {
        res.status(500).json({ message: 'Error saving user', error: err });
    }
});

app.listen(PORT, () => {
    console.log(`Server Running: http://localhost:${PORT}`);
});
