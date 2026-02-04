const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Path to our mock data files
const BOOKINGS_FILE = path.join(__dirname, 'public', 'api', 'bookings.json');
const SERVICES_FILE = path.join(__dirname, 'public', 'api', 'services.json');

// Helper to read JSON files
const readJsonFile = (filePath) => {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error(`Error reading ${filePath}:`, err);
        return [];
    }
};

// Helper to write JSON files
const writeJsonFile = (filePath, data) => {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
    } catch (err) {
        console.error(`Error writing ${filePath}:`, err);
    }
};

// GET /api/services
app.get('/api/services', (req, res) => {
    const services = readJsonFile(SERVICES_FILE);
    res.json(services);
});

// GET /api/bookings
app.get('/api/bookings', (req, res) => {
    const bookings = readJsonFile(BOOKINGS_FILE);
    res.json(bookings);
});

// POST /api/bookings
app.post('/api/bookings', (req, res) => {
    const payload = req.body;
    console.log('✅ Received Booking Request:', payload);

    const bookings = readJsonFile(BOOKINGS_FILE);

    const newBooking = {
        id: "BOOK-" + Date.now(),
        name: payload.serviceName || "Salon Service",
        price: payload.price || "1,499",
        duration: payload.duration || 1,
        ref: `# R${Math.floor(Math.random() * 900) + 100}`,
        status: "Pending",
        date: `${payload.date} • ${payload.time}`
    };

    bookings.unshift(newBooking);
    writeJsonFile(BOOKINGS_FILE, bookings);

    res.status(201).json({
        success: true,
        message: "Booking confirmed successfully!",
        data: newBooking
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
