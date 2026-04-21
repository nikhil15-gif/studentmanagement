const express = require('express');
const studentRoutes = require('./src/routes/student.routes');

const logger = require('./src/middlewares/logger.middleware');
const errorHandler = require('./src/middlewares/error.middleware');
const notFound = require('./src/middlewares/notFound.middleware');

const app = express();

// Built-in middleware
app.use(express.json());

// Custom middleware
app.use(logger);

// Routes
app.use('/api/students', studentRoutes);

// 404 handler
app.use(notFound);

// Error handler (must be last)
app.use(errorHandler);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

module.exports = app;