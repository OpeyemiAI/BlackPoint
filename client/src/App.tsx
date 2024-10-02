import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import LandingPage from './pages/Landing';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import NotFound from './pages/NotFound';
import Home from './pages/main/Home';
import Verify from './pages/auth/Verify';
import ChangePassword from './pages/auth/ChangePassword';
import Success from './pages/auth/Success';
import ForgotPassword from './pages/auth/ForgotPassword';
import Messages from './pages/dashboard/Messages';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/success" element={<Success />} />

        <Route path="/chats" element={<Messages />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
