import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import LandingPage from './pages/Landing';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import NotFound from './pages/NotFound';
import Home from './pages/main/Home';
import TradePage from './pages/main/TradePage';
import MainLayout from './pages/main/MainLayout';
import { Suspense } from 'react';
import CreateTrade from './pages/main/CreateTrade';
import ProfilePage from './pages/main/ProfilePage';

function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Home />} />
            <Route path="/trades" element={<TradePage />} />
            <Route path="/post" element={<CreateTrade />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
