import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import { AdminProvider } from './context/AdminContext';
import AdminLayout from './layouts/AdminLayout';
import MainLayout from './layouts/MainLayout';
import AboutPage from './pages/AboutPage';
import BookShipmentPage from './pages/BookShipmentPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ServicesPage from './pages/ServicesPage';
import TrackShipmentPage from './pages/TrackShipmentPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminLogoutPage from './pages/admin/AdminLogoutPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';
import BranchesPage from './pages/admin/BranchesPage';
import CodManagementPage from './pages/admin/CodManagementPage';
import CreateShipmentAdminPage from './pages/admin/CreateShipmentAdminPage';
import CustomersPage from './pages/admin/CustomersPage';
import PaymentsPage from './pages/admin/PaymentsPage';
import ReportsPage from './pages/admin/ReportsPage';
import RidersPage from './pages/admin/RidersPage';
import SettingsPage from './pages/admin/SettingsPage';
import ShipmentsPage from './pages/admin/ShipmentsPage';
import StaffPage from './pages/admin/StaffPage';

export default function App() {
  return (
    <AdminProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Stage 1: Public Website Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/track" element={<TrackShipmentPage />} />
            <Route path="/track/:trackingId" element={<TrackShipmentPage />} />
            <Route path="/book" element={<BookShipmentPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Stage 2: Admin Dashboard Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="shipments" element={<ShipmentsPage />} />
            <Route path="shipments/new" element={<CreateShipmentAdminPage />} />
            <Route
              path="shipments/pending"
              element={
                <ShipmentsPage
                  title="Pending Shipments"
                  subtitle="Consignments waiting for rider pickup or label verification."
                  fixedStatus="Pending"
                />
              }
            />
            <Route
              path="shipments/in-transit"
              element={
                <ShipmentsPage
                  title="In Transit Shipments"
                  subtitle="Parcels currently moving between regional air and highway hubs."
                  fixedStatus="In Transit"
                />
              }
            />
            <Route
              path="shipments/delivered"
              element={
                <ShipmentsPage
                  title="Delivered Shipments"
                  subtitle="Completed consignments with verified recipient delivery."
                  fixedStatus="Delivered"
                />
              }
            />
            <Route
              path="shipments/returned"
              element={
                <ShipmentsPage
                  title="Returned Shipments"
                  subtitle="Return-to-shipper (RTS) consignments and undelivered returns."
                  fixedStatus="Returned"
                />
              }
            />
            <Route
              path="shipments/cancelled"
              element={
                <ShipmentsPage
                  title="Cancelled Shipments"
                  subtitle="Voided bookings cancelled prior to linehaul dispatch."
                  fixedStatus="Cancelled"
                />
              }
            />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="branches" element={<BranchesPage />} />
            <Route path="riders" element={<RidersPage />} />
            <Route path="staff" element={<StaffPage />} />
            <Route path="cod" element={<CodManagementPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="profile" element={<AdminProfilePage />} />
            <Route path="logout" element={<AdminLogoutPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AdminProvider>
  );
}
