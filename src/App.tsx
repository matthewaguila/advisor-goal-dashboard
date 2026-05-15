import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import OnboardingPage from './pages/OnboardingPage';
import FirmDashboard from './pages/FirmDashboard';
import TeamDashboard from './pages/TeamDashboard';
import IndividualDashboard from './pages/IndividualDashboard';
import DetailView from './pages/DetailView';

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
                <Route path="/team" element={<TeamDashboard />} />
                <Route path="/individual" element={<IndividualDashboard />} />
                <Route path="/detail/:id" element={<DetailView />} />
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
