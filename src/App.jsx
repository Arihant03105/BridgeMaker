import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, ROLES } from './context/AuthContext';
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import ForStudents from './pages/ForPages/ForStudents';
import ForAcademicians from './pages/ForPages/ForAcademicians';
import ForIndustries from './pages/ForPages/ForIndustries';
import StudentPortal from './pages/Portals/StudentPortal';
import AcademicPortal from './pages/Portals/AcademicPortal';
import InstitutionPortal from './pages/Portals/InstitutionPortal';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import NotFound from './pages/NotFound/NotFound';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Home Page */}
          <Route path="/" element={<Home />} />

          {/* Dedicated Category Pages */}
          <Route path="/for-students" element={<ForStudents />} />
          <Route path="/students" element={<Navigate to="/for-students" replace />} />
          
          <Route path="/for-academicians" element={<ForAcademicians />} />
          <Route path="/academicians" element={<Navigate to="/for-academicians" replace />} />

          <Route path="/for-industries" element={<ForIndustries />} />
          <Route path="/industries" element={<Navigate to="/for-industries" replace />} />

          {/* Standalone Authentication Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Role-Based Portals */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                <StudentPortal />
              </ProtectedRoute>
            }
          />

          <Route
            path="/academic/*"
            element={
              <ProtectedRoute allowedRoles={[ROLES.ACADEMIC]}>
                <AcademicPortal />
              </ProtectedRoute>
            }
          />

          <Route
            path="/institution/*"
            element={
              <ProtectedRoute allowedRoles={[ROLES.INSTITUTION]}>
                <InstitutionPortal />
              </ProtectedRoute>
            }
          />

          {/* Catch-all 404 Page Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
