import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { DemoRoleBar } from './components/common/DemoRoleBar';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { ProviderDetailPage } from './pages/ProviderDetailPage';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { CustomerVehiclesPage } from './pages/CustomerVehiclesPage';
import { CustomerAppointmentsPage } from './pages/CustomerAppointmentsPage';
import { ProviderDashboard } from './pages/ProviderDashboard';
import { ProviderServicesPage } from './pages/ProviderServicesPage';
import { ProviderRequestsPage } from './pages/ProviderRequestsPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminProvidersPage } from './pages/AdminProvidersPage';
import { AdminCategoriesPage } from './pages/AdminCategoriesPage';
import { AdminAppointmentsPage } from './pages/AdminAppointmentsPage';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app-container">
          <DemoRoleBar />
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public & Discovery Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/provider/:id" element={<ProviderDetailPage />} />

              {/* Customer Portal Routes */}
              <Route path="/customer/dashboard" element={<CustomerDashboard />} />
              <Route path="/customer/vehicles" element={<CustomerVehiclesPage />} />
              <Route path="/customer/appointments" element={<CustomerAppointmentsPage />} />

              {/* Service Provider Portal Routes */}
              <Route path="/provider/dashboard" element={<ProviderDashboard />} />
              <Route path="/provider/services" element={<ProviderServicesPage />} />
              <Route path="/provider/requests" element={<ProviderRequestsPage />} />

              {/* Admin Management Portal Routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/providers" element={<AdminProvidersPage />} />
              <Route path="/admin/categories" element={<AdminCategoriesPage />} />
              <Route path="/admin/appointments" element={<AdminAppointmentsPage />} />

              {/* Fallback */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}
