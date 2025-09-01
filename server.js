const express = require('express');
const cors = require('cors');
const { processData } = require('./utils/dataProcessor');
const { validateInput } = require('./utils/validation');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// User information (replace with your actual details)
const USER_INFO = {
  user_id: "john_doe_17091999", // Replace with your name and DOB
  email: "john@xyz.com", // Replace with your email
  roll_number: "ABCD123" // Replace with your roll number
};

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: "VIT BFHL API is running",
    endpoints: {
      post: "/bfhl - Process data array"
    }
  });
});

// Main BFHL endpoint
app.post('/bfhl', (req, res) => {
  try {
    // Validate input
    const validation = validateInput(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        is_success: false,
        error: validation.error
      });
    }

    // Process the data
    const result = processData(req.body.data);

    // Return response with user info
    res.status(200).json({
      is_success: true,
      user_id: USER_INFO.user_id,
      email: USER_INFO.email,
      roll_number: USER_INFO.roll_number,
      ...result
    });

  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      error: "Internal server error"
    });
  }
});

// Handle 404
app.use('*', (req, res) => {
  res.status(404).json({
    is_success: false,
    error: "Endpoint not found"
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    is_success: false,
    error: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`🚀 VIT BFHL API running on port ${PORT}`);
  console.log(`📡 POST endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;