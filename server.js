require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/database');
const itemRoutes = require('./src/routes/itemRoutes');

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', itemRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to CRUD API',
    endpoints: {
      create: 'POST /api/create',
      getAll: 'GET /api/get',
      update: 'PUT /api/update/:id',
      delete: 'DELETE /api/delete/:id',
    },
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: err.message,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
