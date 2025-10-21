const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  service: { type: String, required: true },
  staff: { type: String, required: true },
  slotTime: { type: Date, required: true }, // Store time as a Date object
  isConfirmed: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);