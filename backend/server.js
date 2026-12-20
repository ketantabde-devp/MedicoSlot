const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');


// Load environment variables (like MONGO_URI) from the .env file.
dotenv.config();

// Import the database connection function.
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// This route shows the server is alive.
app.get('/', (req, res) => {
  res.send('MedicoSlot backend server is running on http://localhost:' + PORT);
});

// Import the appointment routes.
const appointmentRoutes = require('./routes/appointmentRoutes');

// Use the appointment routes under the /api prefix.
app.use('/api/appointments', appointmentRoutes);

// Connect to MongoDB FIRST, then start the Express server.
// If the database connection fails, db.js logs the error and stops the app.
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log('Backend server listening on port ' + PORT);
  });
};

startServer();
