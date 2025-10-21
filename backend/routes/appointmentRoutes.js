// backend/routes/appointmentRoutes.js

const express = require('express');
const router = express.Router(); // <--- CRITICAL: MUST initialize the router
const appointmentController = require('../controllers/appointmentController');

// Route definitions...
router.get('/', appointmentController.getAllAppointments);
router.post('/', appointmentController.createAppointment);

module.exports = router; // <--- CRITICAL: MUST export the router