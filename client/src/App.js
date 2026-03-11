import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import VideoDetail from './pages/VideoDetail';
import Premium from './pages/Premium';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import About from './pages/About';
import Footer from './components/Footer';
import Formations from './pages/Formations';
import FormationDetail from './pages/FormationDetail';
import Nutrition from './pages/Nutrition';
import Manifestation from './pages/Manifestation';
import Success from './pages/Success';
import Admin from './pages/Admin';
import Settings from './pages/Settings'; 
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'; 
import ScrollToTop from './components/ScrollToTop';
import Contact from './pages/Contact';
import AperoReservation from './pages/AperoReservation';
import AperoReservationSuccess from './pages/AperoReservationSuccess';
import AperosListing from './pages/AperosListing';
// import RevenueDashboard from './pages/RevenueDashboard';


function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/nutrition" element={<Nutrition />} />
              <Route path="/manifestation" element={<Manifestation />} />
              <Route path="/video/:id" element={<VideoDetail />} />
              <Route path="/formations" element={<Formations />} />
              <Route path="/formation/:id" element={<FormationDetail />} />
              <Route path="/premium" element={<Premium />} />
              <Route path="/success" element={<Success />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/about" element={<About />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/apero/:id" element={<AperoReservation />} />
              <Route path="/apero-reservation-success" element={<AperoReservationSuccess />} />
              <Route path="/aperos" element={<AperosListing />} />
              {/* <Route path="/revenue-dashboard" element={<RevenueDashboard />} /> */}
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;