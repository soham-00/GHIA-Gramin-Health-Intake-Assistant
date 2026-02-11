import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import PatientIntake from './pages/PatientIntake';
import DoctorDashboard from './pages/DoctorDashboard';

function App() {
  const [language, setLanguage] = useState('hi');

  return (
    <Router>
      <Layout language={language} setLanguage={setLanguage}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/patient" element={<PatientIntake language={language} />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
