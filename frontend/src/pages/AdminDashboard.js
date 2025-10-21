import React, { useState, useEffect } from 'react';

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/appointments');
        const data = await response.json();
        setAppointments(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch appointments:', error);
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  if (loading) {
    return <div>Loading appointments...</div>;
  }

  return (
    <div>
      <h2>All Scheduled Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <ul>
          {appointments.map((apt) => (
            <li key={apt._id}>
              **{apt.customerName}** for {apt.service} with {apt.staff} on {new Date(apt.slotTime).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminDashboard;