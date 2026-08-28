import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import MarketTicker from './components/MarketTicker/MarketTicker';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

// Viewer & Common Pages
import Home from './pages/home/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import MarketInfo from './pages/market/MarketInfo';
import ChartAnalysis from './pages/chart/ChartAnalysis';
import PriceAlert from './pages/alert/PriceAlert';
import SupportPage from './pages/support/SupportPage';

// Trader Pages
import TradingPage from './pages/trading/TradingPage';
import AssetManagement from './pages/assets/AssetManagement';
import TransactionHistory from './pages/transactions/TransactionHistory';
import PaymentManagement from './pages/payment/PaymentManagement';
import AccountSettings from './pages/account/AccountSettings';
import PromotionPage from './pages/promotions/PromotionPage';

// Admin Portal Page
import AdminPortal from './pages/admin/AdminPortal';

import './App.css';

function App() {
  return (
    <div className="app-layout">
      {/* Toast Notification Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0e131f',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(8px)',
            fontSize: '0.9rem',
          },
          success: {
            iconTheme: {
              primary: '#00f59b',
              secondary: '#000',
            },
          },
          error: {
            iconTheme: {
              primary: '#ff3b69',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Top 24H Live Market Ticker */}
      <MarketTicker />

      {/* Main Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="main-content">
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/market" element={<MarketInfo />} />
          <Route path="/charts" element={<ChartAnalysis />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Pages (Viewer & Trader) */}
          <Route
            path="/alerts"
            element={
              <ProtectedRoute>
                <PriceAlert />
              </ProtectedRoute>
            }
          />
          <Route
            path="/support"
            element={
              <ProtectedRoute>
                <SupportPage />
              </ProtectedRoute>
            }
          />

          {/* Trader Specific Protected Pages */}
          <Route
            path="/trading"
            element={
              <ProtectedRoute>
                <TradingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/assets"
            element={
              <ProtectedRoute>
                <AssetManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/transactions"
            element={
              <ProtectedRoute>
                <TransactionHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <PaymentManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountSettings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/promotions"
            element={
              <ProtectedRoute>
                <PromotionPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Protected Pages */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminPortal />
              </AdminRoute>
            }
          />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
