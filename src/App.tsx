import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import TodayPage from './pages/TodayPage';
import BookPage from './pages/BookPage';
import DeliveriesPage from './pages/DeliveriesPage';
import DeliveryDetailPage from './pages/DeliveryDetailPage';
import RoutesPage from './pages/RoutesPage';
import CompaniesPage from './pages/CompaniesPage';
import UsersPage from './pages/UsersPage';
import SettingsPage from './pages/SettingsPage';
import DeliveryTrackingPage from './pages/DeliveryTrackingPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer-facing pages with their own layouts */}
        <Route path="/track/:id" element={<DeliveryTrackingPage />} />
        
        {/* Admin dashboard routes with shared layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/today" replace />} />
          <Route path="today" element={<TodayPage />} />
          <Route path="book" element={<BookPage />} />
          <Route path="deliveries" element={<DeliveriesPage />} />
          <Route path="deliveries/:id" element={<DeliveryDetailPage />} />
          <Route path="routes" element={<RoutesPage />} />
          <Route path="companies" element={<CompaniesPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;