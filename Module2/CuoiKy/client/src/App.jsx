import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public pages
import Home from './pages/Home';
import Search from './pages/Search';
import CarDetail from './pages/CarDetail';
import Login from './pages/Login';
import Register from './pages/Register';

// Customer pages
import Booking from './pages/Booking';
import Orders from './pages/Orders';
import VehicleReview from './pages/VehicleReview';
import AccountManagement from './pages/AccountManagement';
import Support from './pages/Support';
import Promotions from './pages/Promotions';
import VehicleTracking from './pages/VehicleTracking';
import PaymentManagement from './pages/PaymentManagement';

// Dashboard pages (Provider & Admin)
import ProviderDashboard from './pages/ProviderDashboard';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/car/:id" element={<CarDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Customer Routes - CTM */}
              <Route path="/booking/:id" element={<Booking />} />          {/* CTM-ORD01 */}
              <Route path="/orders" element={<Orders />} />                 {/* CTM-ORD02 */}
              <Route path="/reviews/:vehicleId" element={<VehicleReview />} /> {/* CTM-RVW01 */}
              <Route path="/account" element={<AccountManagement />} />    {/* CTM-ACC01 */}
              <Route path="/support" element={<Support />} />               {/* CTM-SPT01 */}
              <Route path="/promotions" element={<Promotions />} />         {/* CTM-PRM01 */}
              <Route path="/tracking/:orderId" element={<VehicleTracking />} /> {/* CTM-SHP01 */}
              <Route path="/payments" element={<PaymentManagement />} />    {/* CTM-FIN01 */}

              {/* Provider Routes */}
              <Route path="/provider" element={<ProviderDashboard />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
