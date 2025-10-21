import React, { useState } from 'react';

function BookingPage() {
  const [formData, setFormData] = useState({
    customerName: '',
    service: 'Haircut',
    staff: 'Sara',
    slotTime: '',
  });
  const [message, setMessage] = useState('');

  // This function handles changes to all form inputs
  const handleChange = (e) => {
    // Uses the input's 'name' attribute to update the correct property in formData
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Booking...');
    
    // --- Basic validation before sending ---
    if (!formData.customerName || !formData.slotTime) {
      setMessage('Please fill in your name and select a time.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`Success! ${data.message} - Booked for ${formData.customerName}`);
        // Reset the form fields upon successful booking
        setFormData({ customerName: '', service: 'Haircut', staff: 'Sara', slotTime: '' });
      } else {
        setMessage(`Error: ${data.message}`);
      }
    } catch (error) {
      setMessage('Network error. Ensure the backend server is running on port 5000.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h2>Book Your Salon Slot</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* 1. Customer Name Input */}
        <label>
          Customer Name:
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange} // <-- FIX: Attaches the handler
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </label>

        {/* 2. Service Selection */}
        <label>
          Service:
          <select
            name="service"
            value={formData.service}
            onChange={handleChange} // <-- FIX: Attaches the handler
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="Haircut">Haircut</option>
            <option value="Color">Color & Style</option>
            <option value="Manicure">Manicure</option>
          </select>
        </label>

        {/* 3. Staff Selection */}
        <label>
          Staff Member:
          <select
            name="staff"
            value={formData.staff}
            onChange={handleChange} // <-- FIX: Attaches the handler
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="Sara">Sara</option>
            <option value="Tom">Tom</option>
            <option value="Lily">Lily</option>
          </select>
        </label>

        {/* 4. Slot Time Selection */}
        <label>
          Date and Time:
          <input
            type="datetime-local"
            name="slotTime"
            value={formData.slotTime}
            onChange={handleChange} // <-- FIX: Attaches the handler
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </label>
        
        <button type="submit" style={{ padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
          Confirm Booking
        </button>
      </form>
      {message && <p style={{ marginTop: '20px', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
}

export default BookingPage;