import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { ArrowLeft, BrainCircuit, AlertTriangle, CheckCircle2, ChevronRight, Check } from 'lucide-react';
import type { DimensionScore } from '../types';

const EvaluationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { evaluations, candidates, searches } = useApp();

  const evaluation = evaluations.find(e => e.id === id);
  const candidate = candidates.find(c => c.id === evaluation?.candidateId);
  const search = searches.find(s => s.id === evaluation?.jobSearchId);

  if (!evaluation || !candidate || !search) {
    return <div className="p-8">Evaluación no encontrada.</div>;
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

  const DimensionCard = ({ title, scoreObj, maxWeight }: { title: string, scoreObj: DimensionScore, maxWeight: number }) => (
    <div style={{ padding: '1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }}>
        <div className="flex justify-between items-center mb-2">
            <h4 style={{ fontWeight: 600 }}>{title}</h4>
            <div className="flex items-center gap-2">
               <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Score: {scoreObj.score}/100</span>
               <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)' }}>Peso: {maxWeight}%</span>
            </div>
        </div>
        
        <div className="progress-bg" style={{ height: '4px', marginBottom: '1rem' }}>
            <div className="progress-bar" style={{ width: `${scoreObj.score}%`, background: scoreObj.score >= 80 ? 'var(--color-success)' : scoreObj.score >= 50 ? 'var(--color-warning)' : 'var(--color-danger)' }}></div>
        </div>
        
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
            {scoreObj.explanation}
        </p>

        {scoreObj.detectedSignals && scoreObj.detectedSignals.length > 0 && (
            <div className="flex gap-2 flex-wrap mt-2">
                {scoreObj.detectedSignals.map((s, i) => (
                    <span key={i} className="badge badge-primary">{s}</span>
                ))}
            </div>
        )}

        {scoreObj.strengths && scoreObj.strengths.length > 0 && (
            <div className="mt-3">
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-success)', marginBottom: '0.25rem' }}>Fortalezas del Portfolio:</p>
                <ul style={{ paddingLeft: '1rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                    {scoreObj.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
            </div>
        )}
    </div>
  );

  return (
    <div className="animate-fade-in pb-12">
      <div className="mb-4">
        <Link to={`/searches/${search.id}`} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', border: 'none' }}>
           <ArrowLeft size={16} /> Volver al Ranking
        </Link>
      </div>

      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="page-title">Análisis AI: {candidate.name}</h1>
          <p className="page-subtitle flex items-center gap-2">
             Búsqueda: {search.title} <ChevronRight size={14}/> Score Explicable
          </p>
        </div>
         <div className="glass-panel text-center" style={{ padding: '1rem 2rem', minWidth: '150px' }}>
            <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>
                Total Score AI
            </p>
            <h2 style={{ fontSize: '2.5rem', color: evaluation.totalScore >= 80 ? 'var(--color-success)' : evaluation.totalScore >= 50 ? 'var(--color-warning)' : 'var(--color-danger)', lineHeight: 1 }}>
                {evaluation.totalScore}
            </h2>
         </div>
      </div>

      <div className="flex gap-6">
        {/* Left Column: AI Explanation & Overrides */}
        <div style={{ flex: 1 }} className="flex-col gap-6">
            <div className="glass-panel" style={{ padding: '2rem' }}>
                <div className="flex items-center gap-3 mb-4">
                     <span className={`badge status-${evaluation.suggestedStatus.toLowerCase()}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                        Estado Sugerido: {getStatusLabelText(evaluation.suggestedStatus)}
                     </span>
                </div>
                
                <h3 className="flex items-center gap-2 mb-3" style={{ fontSize: '1.25rem', color: 'var(--color-primary)' }}>
                    <BrainCircuit size={20} />
                    Justificación de la IA
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: 'var(--color-text-primary)' }}>
                    {evaluation.overallJustification}
                </p>

                {evaluation.detectedAlerts.length > 0 && (
                    <div className="alert alert-warning mt-6">
                        <AlertTriangle size={20} style={{ flexShrink: 0 }} />
                        <div>
                            <h5 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Alertas Detectadas</h5>
                            <ul style={{ paddingLeft: '1rem', fontSize: '0.875rem' }}>
                                {evaluation.detectedAlerts.map(a => <li key={a}>{a}</li>)}
                            </ul>
                        </div>
                    </div>
                )}

                 {evaluation.detectedMissingInfo.length > 0 && (
                    <div className="alert alert-info mt-4">
                        <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                        <div>
                            <h5 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Información Faltante (Deseables)</h5>
                            <p style={{ fontSize: '0.875rem' }}>No se evidenció: {evaluation.detectedMissingInfo.join(', ')}</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Revisión Manual del Seleccionador</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                    La IA actúa como copiloto. El seleccionador tiene la última palabra sobre el candidato.
                </p>

                <div className="flex gap-2">
                    <button className="btn btn-outline" style={{flex: 1, borderColor: 'var(--color-success)', color: 'var(--color-success)'}}>
                        <Check size={16} /> Avanzar
                    </button>
                    <button className="btn btn-outline" style={{flex: 1, borderColor: 'var(--color-danger)', color: 'var(--color-danger)'}}>
                        Descartar
                    </button>
                </div>
            </div>
            
            {/* Quick CV Info Snippet */}
            <div className="glass-panel" style={{ padding: '1.5rem', background: 'var(--color-bg-base)' }}>
                <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '1rem'}}>Datos de Contacto extraídos</h4>
                <div className="text-sm text-text-secondary flex-col gap-2">
                     <div><strong>Email:</strong> {candidate.email}</div>
                     <div><strong>Tel:</strong> {candidate.phone}</div>
                     <div><strong>Locación:</strong> {candidate.location}</div>
                     {candidate.hasPortfolio && (
                         <div style={{ marginTop: '0.5rem' }}>
                             <a href={`https://${candidate.portfolioUrl}`} target="_blank" className="btn btn-outline" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>Ver Portfolio Link</a>
                         </div>
                     )}
                </div>
            </div>
        </div>

        {/* Right Column: Dimension Breakdown */}
        <div style={{ flex: 1 }}>
             <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Desglose por Dimensiones</h3>
             
             <DimensionCard title="Experiencia Laboral" scoreObj={evaluation.dimensionScores.experience} maxWeight={40} />
             <DimensionCard title="Conocimientos Técnicos" scoreObj={evaluation.dimensionScores.techSkills} maxWeight={30} />
             <DimensionCard title="Formación Académica" scoreObj={evaluation.dimensionScores.education} maxWeight={10} />
             <DimensionCard title="Competencias" scoreObj={evaluation.dimensionScores.softSkills} maxWeight={15} />
             <DimensionCard title="Estabilidad" scoreObj={evaluation.dimensionScores.stability} maxWeight={5} />
             
             {evaluation.dimensionScores.portfolio && (
                 <DimensionCard title="Análisis de Portafolio" scoreObj={evaluation.dimensionScores.portfolio} maxWeight={35} />
             )}
        </div>
      </div>
    </div>
  );
};

export default EvaluationDetail;
