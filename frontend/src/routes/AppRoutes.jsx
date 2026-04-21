import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import UserHome from '../pages/user/UserHome';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ProtectedRoute from '../components/auth/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<Home />} /> {/* Configured to Home as placeholder */}
      
      {/* Protected Routes for USER */}
      <Route 
        path="/collection" 
        element={
          <ProtectedRoute allowedRoles={['USER']}>
            <UserHome />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/history" 
        element={
          <ProtectedRoute allowedRoles={['USER']}>
            <UserHome />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute allowedRoles={['USER']}>
            <UserHome />
          </ProtectedRoute>
        } 
      />

      {/* Protected Routes for ADMIN */}
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />

      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
