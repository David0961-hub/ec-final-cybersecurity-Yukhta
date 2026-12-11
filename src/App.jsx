import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PasswordAnalyzerPage from './pages/PasswordAnalyzerPage';
import KnowledgeBasePage from './pages/KnowledgeBasePage';
import VulnerabilityDetailPage from './pages/VulnerabilityDetailPage';
import ProgramPage from './pages/ProgramPage';
import ContactsPage from './pages/ContactsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/password-analyzer" element={<PasswordAnalyzerPage />} />
          <Route path="/knowledge-base" element={<KnowledgeBasePage />} />
          <Route path="/knowledge-base/:id" element={<VulnerabilityDetailPage />} />
          <Route path="/program" element={<ProgramPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
