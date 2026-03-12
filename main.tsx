import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import SearchesList from './pages/SearchesList';
import SearchDetail from './pages/SearchDetail';
import ConfigCriteria from './pages/ConfigCriteria';
import CreateSearch from './pages/CreateSearch';
import UploadCVs from './pages/UploadCVs';
import EvaluationDetail from './pages/EvaluationDetail';
import './index.css';

// Placeholder Pages
const CandidatesList = () => <div className="page-header"><h1 className="page-title">Candidatos Base de Datos</h1><p className="page-subtitle">Próximamente: Vista global de todo el pool de talentos.</p></div>;

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="searches" element={<SearchesList />} />
            <Route path="searches/new" element={<CreateSearch />} />
            <Route path="searches/:id" element={<SearchDetail />} />
            <Route path="searches/:id/config" element={<ConfigCriteria />} />
            <Route path="searches/:id/upload" element={<UploadCVs />} />
            <Route path="evaluations/:id" element={<EvaluationDetail />} />
            
            <Route path="candidates" element={<CandidatesList />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
