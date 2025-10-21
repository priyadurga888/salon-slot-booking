import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookingPage from './pages/BookingPage'; // Customer interface
import AdminDashboard from './pages/AdminDashboard'; // Staff/Admin interface
import './App.css'; // For basic styling

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/">Book Now</Link> | 
          <Link to="/admin">Admin</Link>
        </nav>
        
        <Routes>
          <Route path="/" element={<BookingPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;