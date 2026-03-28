/**
 * App Component
 * Main application root with routing and state management
 */

import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ModulesPage from './pages/ModulesPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import Login from './pages/Login.jsx';
import Profile from './pages/Profile.jsx';
import { useProgressData } from './hooks/useProgressData.js';
import { ROUTE_PATHS } from './utils/constants.js';
import './App.css';
import './styles/components.css';
import './styles/layout.css';
import './styles/charts.css';

function App() {
  const {
    modules,
    trendData,
    activities,
    isLoading,
    lastUpdated,
    updateModuleProgress,
    addModuleTime,
    refreshData,
  } = useProgressData();

  const [user, setUser] = useState(null);

  const handleLoginSuccess = useCallback((userData) => {
    setUser(userData);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <Router>
      <Layout lastUpdated={lastUpdated} onRefresh={refreshData} user={user}>
        <Routes>
          <Route
            path={ROUTE_PATHS.DASHBOARD}
            element={
              <Dashboard
                modules={modules}
                activities={activities}
                isLoading={isLoading}
              />
            }
          />
          <Route
            path={ROUTE_PATHS.MODULES}
            element={
              <ModulesPage
                modules={modules}
                activities={activities}
                isLoading={isLoading}
                onUpdateModule={updateModuleProgress}
                onAddTime={addModuleTime}
              />
            }
          />
          <Route
            path={ROUTE_PATHS.ANALYTICS}
            element={
              <AnalyticsPage
                modules={modules}
                trendData={trendData}
                activities={activities}
                isLoading={isLoading}
              />
            }
          />
          <Route
            path={ROUTE_PATHS.LOGIN}
            element={<Login onLoginSuccess={handleLoginSuccess} />}
          />
          <Route
            path={ROUTE_PATHS.PROFILE}
            element={<Profile user={user} onLogout={handleLogout} />}
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
