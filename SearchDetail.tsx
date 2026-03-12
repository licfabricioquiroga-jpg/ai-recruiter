import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { Settings, Upload, BrainCircuit, ArrowLeft, CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

const SearchDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { searches, evaluations, candidates } = useApp();

  const search = searches.find(s => s.id === id);
  const searchEvaluations = evaluations.filter(e => e.jobSearchId === id)
    .sort((a, b) => b.totalScore - a.totalScore); // Sort by highest score

  if (!search) {
    return <div className="p-8">Búsqueda no encontrada.</div>;
  }

  const getStatusLabelText = (status: string) => {
    switch(status) {
        case 'Advance': return 'Avanza';
        case 'Review': return 'Revisar';
        case 'Reserve': return 'Reserva';
        case 'Reject': return 'Descartado';
        default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
        case 'Advance': return <CheckCircle2 size={16} />;
        case 'Review': return <AlertTriangle size={16} />;
        case 'Reserve': return <Info size={16} />;
        case 'Reject': return <XCircle size={16} />;
        default: return null;
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <Link to="/searches" className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', border: 'none' }}>
           <ArrowLeft size={16} /> Volver
        </Link>
      </div>
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="page-title">{search.title}</h1>
          <p className="page-subtitle text-sm mt-1">{search.description}</p>
        </div>
        <div className="flex gap-3">
          <Link to={`/searches/${id}/config`} className="btn btn-secondary">
            <Settings size={18} /> Criterio IA
          </Link>
          <Link to={`/searches/${id}/upload`} className="btn btn-primary">
            <Upload size={18} /> Subir CVs
          </Link>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '0' }}>
         <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BrainCircuit size={20} style={{ color: 'var(--color-primary)'}} />
                Ranking de Candidatos
            </h3>
            <span className="badge badge-neutral">{searchEvaluations.length} evaluados</span>
         </div>

         {searchEvaluations.length === 0 ? (
            <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                <p>No hay candidatos evaluados para esta búsqueda aún.</p>
                <Link to={`/searches/${id}/upload`} className="btn btn-primary" style={{ marginTop: '1rem' }}>Sube el primer CV</Link>
            </div>
         ) : (
            <div style={{ padding: '1.5rem' }} className="flex-col gap-4">
                {searchEvaluations.map((evalu, idx) => {
                    const candidate = candidates.find(c => c.id === evalu.candidateId);
                    if (!candidate) return null;

                    return (
                        <div key={evalu.id} style={{ 
                            display: 'grid', 
                            gridTemplateColumns: '60px 2fr 1fr 1fr 1.5fr auto', 
                            gap: '1rem', 
                            alignItems: 'center',
                            padding: '1rem',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            background: idx === 0 ? 'rgba(99, 102, 241, 0.05)' : 'transparent',
                            borderColor: idx === 0 ? 'rgba(99, 102, 241, 0.3)' : 'var(--color-border)'
                        }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-muted)', textAlign: 'center' }}>
                                #{idx + 1}
                            </div>
                            
                            <div>
                                <h4 style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{candidate.name}</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                                    {candidate.professionalSummary.substring(0, 60)}...
                                </p>
                            </div>

                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: evalu.totalScore >= 80 ? 'var(--color-success)' : evalu.totalScore >= 50 ? 'var(--color-warning)' : 'var(--color-danger)' }}>
                                    {evalu.totalScore}
                                </div>
                                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-muted)'}}>Score total</span>
                            </div>

                            <div className="flex justify-center">
                                <span className={`badge status-${evalu.suggestedStatus.toLowerCase()}`} style={{ display: 'inline-flex', gap: '0.25rem' }}>
                                    {getStatusIcon(evalu.suggestedStatus)}
                                    {getStatusLabelText(evalu.suggestedStatus)}
                                </span>
                            </div>

                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                                {evalu.detectedAlerts.length > 0 ? (
                                    <span style={{ color: 'var(--color-warning)' }}>
                                        <AlertTriangle size={12} style={{ display: 'inline', marginRight: '4px' }} />
                                        {evalu.detectedAlerts.length} alertas detectadas
                                    </span>
                                ) : (
                                    <span>Análisis limpio</span>
                                )}
                            </div>

                            <div>
                               <Link to={`/evaluations/${evalu.id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                                  Ver Detalle Explicable
                               </Link>
                            </div>
                        </div>
                    )
                })}
            </div>
         )}
      </div>
    </div>
  );
};

export default SearchDetail;
