import { Suspense } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import LandingPage from './pages/Landing';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import NotFound from './pages/NotFound';
import Home from './pages/dashboard/Home';
import Verify from './pages/auth/Verify';
import ChangePassword from './pages/auth/ChangePassword';
import Success from './pages/auth/Success';
import ForgotPassword from './pages/auth/ForgotPassword';
import TradePage from './pages/dashboard/TradePage';
import MainLayout from './pages/dashboard/MainLayout';
import CreateTrade from './pages/dashboard/CreateTrade';
import ProfilePage from './pages/dashboard/ProfilePage';
import Messages from './pages/dashboard/Messages';
import Subscription from './components/Subscription';
// import ProfileDetails from './pages/dashboard/profile/ProfileDetails';
// import HelpCenter from './components/main/profile/HelpCenter';
// import PrivacyPolicy from './components/main/profile/PrivacyPolicy';
import Loader from './pages/Loader';
import ProtectedRoute from './pages/ProtectedRoute';
import HelpCenter from './components/main/profile/HelpCenter';
// import PrivacyPolicy from './components/main/profile/PrivacyPolicy';

import Layout from './pages/Layout';
import Contact from './pages/Contact';
import About from './pages/About';
import Legal from './pages/dashboard/Legal';
import MainAdminLayout from './pages/admin/MainLayout';
import AdminHome from '@/pages/admin/Home';
import Users from './pages/admin/Users';
import Currencies from './pages/admin/Currencies';
import Trades from './pages/admin/Trades';
import Payments from './pages/admin/Payments';
import Reports from './pages/admin/Reports';
import UserReview from './pages/admin/UserReview';
import Marketplace from './pages/Marketplace';
import ProtectedRouteAdmin from './pages/ProtectedRouteAdmin';
import UserProfile from './pages/dashboard/UserProfile';
import RestrictedPage from './pages/dashboard/RestrictedPage';
import BlockedPage from './pages/dashboard/BlockedPage';

function App() {
  return (
    <Router>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/restricted" element={<RestrictedPage />} />
            <Route path="/blocked" element={<BlockedPage />} />
          </Route>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/success" element={<Success />} />
          <Route path="/help" element={<HelpCenter />} />
          {/* <Route path="/privacy" element={<PrivacyPolicy />} /> */}

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/dashboard" element={<TradePage />} />
              <Route path="/trades/:tradeId?" element={<CreateTrade />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/chats" element={<Messages />} />
              <Route path="/subscription" element={<Subscription />} />
              <Route path="/profile/:userId" element={<UserProfile />} />
            </Route>
          </Route>

          <Route element={<ProtectedRouteAdmin />}>
            <Route path="/admin" element={<MainAdminLayout />}>
              <Route path="/admin" element={<AdminHome />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/trades" element={<Trades />} />
              <Route path="/admin/currencies" element={<Currencies />} />
              <Route path="/admin/review" element={<UserReview />} />
              <Route path="/admin/payments" element={<Payments />} />
              <Route path="/admin/reports" element={<Reports />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
