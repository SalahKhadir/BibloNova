import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home';
import Auth from '../pages/Auth';
import UserHome from '../pages/user/UserHome';
import BookDetails from '../pages/user/BookDetails';
import Profile from '../pages/user/Profile';
import Favorites from '../pages/user/Favorites';
import ReadHistory from '../pages/user/ReadHistory';
import AdminDashboard from '../pages/admin/AdminDashboard';
import BookManagement from '../pages/admin/BookManagement';
import UserManagement from '../pages/admin/UserManagement';
import AiSettings from '../pages/admin/AiSettings';
import ProtectedRoute from '../components/auth/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Auth initialIsLogin={true} />} />
      <Route path="/register" element={<Auth initialIsLogin={false} />} />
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
        path="/collection/:id" 
        element={
          <ProtectedRoute allowedRoles={['USER']}>
            <BookDetails />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/favorites" 
        element={
          <ProtectedRoute allowedRoles={['USER']}>
            <Favorites />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/history" 
        element={
          <ProtectedRoute allowedRoles={['USER']}>
            <ReadHistory />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute allowedRoles={['USER']}>
            <Profile />
          </ProtectedRoute>
        } 
      />

      {/* Protected Routes for ADMIN */}
      <Route 
        path="/admin/users" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <UserManagement />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/ai-settings" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AiSettings />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/books" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <BookManagement />
          </ProtectedRoute>
        } 
      />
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
