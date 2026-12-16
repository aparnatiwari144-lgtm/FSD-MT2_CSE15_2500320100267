// Import packages
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const dns = require('dns');

// Load environment variables FIRST
dotenv.config();

// Configure DNS
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Import database connection
const connectDB = require('./config/db');

// Import routes
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default route
app.get('/', (req, res) => {
    res.send('E-Commerce API is running successfully!');
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server only after MongoDB connects
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();