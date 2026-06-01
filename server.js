require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./src/config/db'); // Import database connection function
const { errorHandler, notFound } = require('./src/middlewares/errorMiddleware');

const app = express();

// Connect to the Database
connectDB();

// Middleware
app.use(express.json()); // Parses incoming JSON requests
app.use(morgan("dev"));
app.use(cors()); // Enables Cross-Origin Resource Sharing
app.use(helmet()); // Adds security headers

// Import Routes
const authRoutes = require('./src/routes/authRoutes');
const eventRoutes = require('./src/routes/eventRoutes');

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);

// Basic test route
app.get('/', (req, res) => {
    res.send('Event Locator Backend API is running...');
});

// Error Handling Middlewares
app.use(notFound);
app.use(errorHandler);

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
