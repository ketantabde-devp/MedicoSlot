// backend/routes/appointmentRoutes.js
// REST API endpoints for clinic appointments.

const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// POST /api/appointments — create a new appointment
// Body should contain: patientName, phone, age, doctorName, appointmentDate, appointmentTime, [reason]
router.post('/', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    const saved = await appointment.save();
    res.status(201).json(saved);
  } catch (error) {
    // Mongoose will mark required fields missing as validation errors.
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
});

// GET /api/appointments — get all appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ appointmentDate: 1, appointmentTime: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/appointments/:id — get one appointment
router.get('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error) {
    // Mongoose CastError happens when the :id is not a valid ObjectId.
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid appointment ID format' });
    }
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/appointments/:id — update an appointment
router.put('/:id', async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.json(updated);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid appointment ID format' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/appointments/:id — delete an appointment
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid appointment ID format' });
    }
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
