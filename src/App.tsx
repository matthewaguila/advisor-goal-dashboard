import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import OnboardingPage from './pages/OnboardingPage';
import FirmDashboard from './pages/FirmDashboard';
import IndividualDashboard from './pages/IndividualDashboard';
import DetailView from './pages/DetailView';
import ManageGoalsPage from './pages/ManageGoalsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/onboard" element={<OnboardingPage />} />
        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Navigate to="/firm" replace />} />
                <Route path="/firm" element={<FirmDashboard />} />
                <Route path="/individual" element={<IndividualDashboard />} />
                <Route path="/detail/:id" element={<DetailView />} />
                <Route path="/manage-goals" element={<ManageGoalsPage />} />
                <Route path="/goals" element={<FirmDashboard />} />
                <Route path="/coaching" element={<FirmDashboard />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
