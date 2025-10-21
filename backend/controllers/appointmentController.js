const Appointment = require('../models/Appointment');

exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({});
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching appointments', error: error.message });
  }
};

exports.createAppointment = async (req, res) => {
  const { customerName, service, staff, slotTime } = req.body;
  if (!customerName || !service || !staff || !slotTime) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const newAppointment = new Appointment({ customerName, service, staff, slotTime, isConfirmed: true });
    await newAppointment.save();
    res.status(201).json({ message: 'Appointment booked successfully!', appointment: newAppointment });
  } catch (error) {
    res.status(500).json({ message: 'Booking failed', error: error.message });
  }
};