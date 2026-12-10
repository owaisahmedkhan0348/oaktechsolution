import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AdminGate from './components/AdminGate';
import AdminLayout from './components/AdminLayout';
import Home from './pages/Home';
import Software from './pages/Software';
import SoftwareDetail from './pages/SoftwareDetail';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import { DownloadGuide, Privacy, Terms } from './pages/InfoPages';
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import SoftwareAdmin from './pages/admin/SoftwareAdmin';
import ServicesAdmin from './pages/admin/ServicesAdmin';
import EnquiriesAdmin from './pages/admin/EnquiriesAdmin';
import SettingsAdmin from './pages/admin/SettingsAdmin';
import { SiteProvider } from './site';

export default function App() {
  return (
    <SiteProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="software" element={<Software />} />
            <Route path="software/:id" element={<SoftwareDetail />} />
            <Route path="services" element={<Services />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="download-guide" element={<DownloadGuide />} />

            {/* Legacy PHP route aliases */}
            <Route path="index.php" element={<Navigate to="/" replace />} />
            <Route path="software.php" element={<Navigate to="/software" replace />} />
            <Route path="software-details.php" element={<Navigate to="/software" replace />} />
            <Route path="services.php" element={<Navigate to="/services" replace />} />
            <Route path="about.php" element={<Navigate to="/about" replace />} />
            <Route path="contact.php" element={<Navigate to="/contact" replace />} />
            <Route path="privacy.php" element={<Navigate to="/privacy" replace />} />
            <Route path="terms.php" element={<Navigate to="/terms" replace />} />
            <Route path="download-guide.php" element={<Navigate to="/download-guide" replace />} />
          </Route>

          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="admin/login.php" element={<Navigate to="/admin/login" replace />} />
          <Route path="admin" element={<AdminGate />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="software" element={<SoftwareAdmin />} />
              <Route path="services" element={<ServicesAdmin />} />
              <Route path="enquiries" element={<EnquiriesAdmin />} />
              <Route path="settings" element={<SettingsAdmin />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SiteProvider>
  );
}
