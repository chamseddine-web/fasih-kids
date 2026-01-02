import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import KidsDashboard from './pages/KidsDashboard';
import ParentDashboard from './pages/ParentDashboard';
import Lesson from './pages/Lesson';
import Games from './pages/Games';
import Profile from './pages/Profile';
import Map from './pages/Map';
import Leaderboard from './pages/Leaderboard';
import Shop from './pages/Shop';
import './App.css';

const ProtectedRoute = ({ children, role }) => {
    const { user, loading } = useAuth();
    if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
    if (!user) return <Navigate to="/login" />;
    if (role && user.role !== role) return <Navigate to={user.role === 'parent' ? '/parent' : '/play'} />;
    return children;
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/play" element={<ProtectedRoute role="kid"><KidsDashboard /></ProtectedRoute>} />
                    <Route path="/parent" element={<ProtectedRoute role="parent"><ParentDashboard /></ProtectedRoute>} />
                    <Route path="/lesson/:id" element={<ProtectedRoute><Lesson /></ProtectedRoute>} />
                    <Route path="/games" element={<ProtectedRoute><Games /></ProtectedRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                    <Route path="/map" element={<ProtectedRoute><Map /></ProtectedRoute>} />
                    <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
                    <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
