import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import WildsLayout from './components/WildsLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Memberships from './pages/Memberships';
import Contact from './pages/Contact';

// Legacy imports preserved but unused for the public website
// import { AuthProvider, useAuth } from './context/AuthContext';
// import Layout from './components/Layout';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import Scanner from './pages/Scanner';
// import AccessGranted from './pages/AccessGranted';

function App() {
  return (
    <BrowserRouter>
      {/* <AuthProvider> */}
        <Routes>
          <Route path="/" element={<WildsLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="memberships" element={<Memberships />} />
            <Route path="contact" element={<Contact />} />
            {/* Catch all redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>

          {/* Legacy Routes (Disabled)
          <Route path="/login" element={<Layout />}>
             <Route index element={<Login />} />
          </Route>
          <Route path="/app" element={<Layout />}>
            <Route index element={<Dashboard />} />
          </Route>
          */}
        </Routes>
      {/* </AuthProvider> */}
    </BrowserRouter>
  );
}

export default App;
