import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Components
import Loader from './components/Loader';
import MapHome from './pages/MapHome';
import Login from './pages/Login';
import Register from './pages/Register';
import Ranking from './pages/Ranking';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import OwnerOnboarding from './pages/OwnerOnboarding';
import MyBusiness from './pages/MyBusiness';
import ReviewsView from './pages/ReviewsView';
import { useState, useEffect } from 'react';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Cargando PintDex...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show loader for a bit to showcase the animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 1.5s draw + 0.5s pause

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <Loader active={loading} />
      <div className="app-container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/" element={
            <PrivateRoute>
              <MapHome />
            </PrivateRoute>
          } />

          <Route path="/ranking" element={
            <PrivateRoute>
              <Ranking />
            </PrivateRoute>
          } />

          <Route path="/favorites" element={
            <PrivateRoute>
              <Favorites />
            </PrivateRoute>
          } />

          <Route path="/profile" element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } />

          <Route path="/onboarding" element={
            <PrivateRoute>
              <OwnerOnboarding />
            </PrivateRoute>
          } />

          <Route path="/my-business" element={
            <PrivateRoute>
              <MyBusiness />
            </PrivateRoute>
          } />
          
          <Route path="/reviews/:id" element={
            <PrivateRoute>
              <ReviewsView />
            </PrivateRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
