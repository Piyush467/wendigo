import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import HomePage from './Pages/HomePage';
import AboutPage from './Pages/AboutPage';
import Blog from './Pages/Blog'
import BlogDetail from './Pages/BlogDetail'
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import './App.css';

// Admin Components
import AdminLogin from './Pages/Admin/Login.jsx'
import AdminDashboard from './Pages/Admin/Dashboard.jsx'
import BlogManager from './Pages/Admin/Blog.jsx'
import ProtectedRoute from './Pages/Admin/ProtectedRoute.jsx'

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Check login status on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAdminLoggedIn(true);
    }
  }, []);

  return (
    <Router>
      <ReactLenis root>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          {/* --- ADMIN ROUTES (No Navbar/Footer) --- */}
          <Route
            path="/admin"
            element={<AdminLogin setIsAdminLoggedIn={setIsAdminLoggedIn} />}
          />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute isLoggedIn={isAdminLoggedIn}>
                <AdminDashboard setIsAdminLoggedIn={setIsAdminLoggedIn} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/blog"
            element={
              <ProtectedRoute isLoggedIn={isAdminLoggedIn}>
                <BlogManager setIsAdminLoggedIn={setIsAdminLoggedIn} />
              </ProtectedRoute>
            }
          />
        </Routes>
        {/* <Footer /> */}
      </ReactLenis>
    </Router>
  );
}

export default App
