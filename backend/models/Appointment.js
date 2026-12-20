// backend/models/Appointment.js
// Mongoose schema and model for a clinic appointment.

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the structure of an appointment document.
// Each field has a type and optional validators (required, default, enum, etc.).
const appointmentSchema = new Schema({
  patientName: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  doctorName: {
    type: String,
    required: true,
  },
  appointmentDate: {
    type: String,
    required: true,
  },
  appointmentTime: {
    type: String,
    required: true,
  },
  reason: {
    type: String,
  },  // optional — not required
  status: {
    type: String,
    default: 'Pending',
    enum: ['Pending', 'Completed', 'Cancelled'],
  },
});

// Export the model as 'Appointment' so other files can use it.
module.exports = mongoose.model('Appointment', appointmentSchema);
