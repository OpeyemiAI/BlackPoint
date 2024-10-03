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

function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/success" element={<Success />} />

          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Home />} />
            <Route path="/trades" element={<TradePage />} />
            <Route path="/post" element={<CreateTrade />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/chats" element={<Messages />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
