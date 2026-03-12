import React from 'react';
import { useApp } from '../store/AppContext';
import { Link } from 'react-router-dom';
import { Plus, Settings2, BrainCircuit, Users } from 'lucide-react';

const SearchesList: React.FC = () => {
  const { searches, evaluations } = useApp();

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div className="page-header flex justify-between items-center">
          <div>
            <h1 className="page-title">Búsquedas Activas</h1>
            <p className="page-subtitle">Gestiona y monitorea tus procesos de selección.</p>
          </div>
          <Link to="/searches/new" className="btn btn-primary">
            <Plus size={18} /> Nueva búsqueda
          </Link>
        </div>
      </div>

      <div className="flex-col gap-4">
        {searches.map(search => {
          const searchEvals = evaluations.filter(e => e.jobSearchId === search.id);
          
          return (
            <div key={search.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 style={{ fontSize: '1.25rem' }}>{search.title}</h3>
                  <span className={`badge ${search.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>
                    {search.status}
                  </span>
                </div>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginBottom: '1rem', maxWidth: '600px' }}>
                  {search.description}
                </p>
                <div className="flex gap-4 text-sm text-text-muted">
                    <div className="flex items-center gap-1" style={{color: 'var(--color-text-secondary)', fontSize: '0.8rem'}}>
                        <Users size={14} /> {searchEvals.length} Analizados
                    </div>
                     <div className="flex items-center gap-1" style={{color: 'var(--color-text-secondary)', fontSize: '0.8rem'}}>
                        <BrainCircuit size={14} /> IA Configurada
                    </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Link to={`/searches/${search.id}/config`} className="btn btn-secondary" title="Configurar IA">
                  <Settings2 size={18} />
                  Criterio IA
                </Link>
                <Link to={`/searches/${search.id}`} className="btn btn-primary" title="Ver Ranking">
                  Ver Panel
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SearchesList;
