import React from 'react';
import { useApp } from '../store/AppContext';
import { Briefcase, Users, BrainCircuit } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { searches, evaluations, candidates } = useApp();

  const activeSearches = searches.filter(s => s.status === 'active');
  const totalCandidates = candidates.length;
  
  // Get recent evaluations
  const recentEvaluations = [...evaluations]
    .sort((a, b) => new Date(b.evaluatedAt).getTime() - new Date(a.evaluatedAt).getTime())
    .slice(0, 5);

  const statusLabels: Record<string, string> = {
    'Advance': 'Avanza',
    'Review': 'Revisar',
    'Reserve': 'Reserva',
    'Reject': 'Descartado'
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Resumen de tus procesos de selección con IA</p>
        </div>
        <Link to="/searches/new" className="btn btn-primary">
          <Briefcase size={18} /> Nueva búsqueda
        </Link>
      </div>

      <div className="flex gap-6 mb-8">
        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div style={{ padding: '1rem', background: 'var(--color-primary-light)', borderRadius: 'var(--radius-md)', color: 'var(--color-primary)' }}>
              <Briefcase size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Búsquedas Activas</p>
              <h3 style={{ fontSize: '1.5rem' }}>{activeSearches.length}</h3>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div style={{ padding: '1rem', background: 'var(--color-info-bg)', borderRadius: 'var(--radius-md)', color: 'var(--color-info)' }}>
              <Users size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Candidatos en Base</p>
              <h3 style={{ fontSize: '1.5rem' }}>{totalCandidates}</h3>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
             <div style={{ padding: '1rem', background: 'var(--color-accent-light)', borderRadius: 'var(--radius-md)', color: 'var(--color-accent)' }}>
              <BrainCircuit size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>CVs Analizados</p>
              <h3 style={{ fontSize: '1.5rem' }}>{evaluations.length}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="glass-panel" style={{ flex: 2, padding: '1.5rem' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem' }}>Búsquedas Recientes</h3>
            <Link to="/searches" className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}>
              Ver todas
            </Link>
          </div>
          
          <div className="flex-col gap-4">
            {activeSearches.map(search => (
              <div key={search.id} style={{ padding: '1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                <div className="flex justify-between items-center mb-2">
                  <h4 style={{ color: 'var(--color-primary)' }}>{search.title}</h4>
                   <span className="badge badge-success">Activa</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
                   {search.description.substring(0, 100)}...
                </p>
                <Link to={`/searches/${search.id}`} className="btn btn-secondary" style={{ width: '100%' }}>
                  Ver Panel de IA
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>Últimas Evaluaciones</h3>
          <div className="flex-col gap-3">
            {recentEvaluations.map(evalu => {
              const candidate = candidates.find(c => c.id === evalu.candidateId);
              return (
                <div key={evalu.id} style={{ padding: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>
                   <div className="flex justify-between items-center mb-1">
                      <span style={{ fontWeight: 500 }}>{candidate?.name}</span>
                      <span className={`badge status-${evalu.suggestedStatus.toLowerCase()}`}>{statusLabels[evalu.suggestedStatus] || evalu.suggestedStatus}</span>
                   </div>
                   <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      Score IA: {evalu.totalScore}/100
                   </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;
