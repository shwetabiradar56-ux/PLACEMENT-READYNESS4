import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import Assessments from './pages/Assessments';
import Resources from './pages/Resources';
import Profile from './pages/Profile';
import JDAnalysis from './pages/JDAnalysis';
import Results from './pages/Results';
import HistoryPage from './pages/History';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
        <Route path="/practice" element={<DashboardLayout />}>
          <Route index element={<Practice />} />
        </Route>
        <Route path="/assessments" element={<DashboardLayout />}>
          <Route index element={<Assessments />} />
        </Route>
        <Route path="/resources" element={<DashboardLayout />}>
          <Route index element={<Resources />} />
        </Route>
        <Route path="/profile" element={<DashboardLayout />}>
          <Route index element={<Profile />} />
        </Route>
        <Route path="/analyze" element={<DashboardLayout />}>
          <Route index element={<JDAnalysis />} />
        </Route>
        <Route path="/results" element={<DashboardLayout />}>
          <Route index element={<Results />} />
        </Route>
        <Route path="/history" element={<DashboardLayout />}>
          <Route index element={<HistoryPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
