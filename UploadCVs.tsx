import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { ArrowLeft, UploadCloud, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import type { Candidate } from '../types';

const UploadCVs: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { searches, addCandidate, evaluateCandidatesForSearch } = useApp();
  
  const search = searches.find(s => s.id === id);
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!search) {
    return <div className="p-8">Búsqueda no encontrada.</div>;
  }

  const handleSimulateUpload = () => {
    setIsUploading(true);
    
    // Simulate file upload delay
    setTimeout(() => {
        setIsUploading(false);
        setIsProcessing(true);
        
        // Simulate extracting data and saving candidate
        setTimeout(() => {
            const mockExtractedCandidate: Candidate = {
                id: `cand-new-${Date.now()}`,
                name: 'Ana Martínez',
                email: 'ana.m@email.com',
                phone: '+34 622 222 222',
                location: 'Valencia, España',
                professionalSummary: 'Especialista Frontend motivada con experiencia en e-commerce y pasión por el clean code.',
                experienceTimeline: [
                    {
                        role: 'React Developer',
                        company: 'ShopOnline',
                        durationMonths: 48,
                        description: 'Desarrollo de carrito de compras y pasarela de pagos. Mejora del LCP en 2 segundos.',
                        sector: 'E-commerce',
                        achievements: ['Incremento de conversión en 15%'],
                        isLeadership: false
                    }
                ],
                education: [
                    { degree: 'CFGS Desarrollo de Aplicaciones Web', institution: 'IES', date: '2020' }
                ],
                coursesCertifications: ['React Performance Course'],
                technicalSkills: ['React', 'JavaScript', 'CSS Modules', 'Zustand', 'Jest'],
                languages: [{ language: 'Inglés', level: 'B1' }],
                hasPortfolio: search.portfolioRequirement !== 'not_required', // smart mock
                portfolioUrl: 'github.com/anam',
                portfolioDescription: 'Proyectos de e-commerce y componentes UI.'
            };
            
            addCandidate(mockExtractedCandidate);
            evaluateCandidatesForSearch(search.id);
            
            navigate(`/searches/${search.id}`);
        }, 1500);
        
    }, 1000);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <Link to={`/searches/${search.id}`} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', border: 'none' }}>
           <ArrowLeft size={16} /> Volver a {search.title}
        </Link>
      </div>

      <div className="page-header">
        <h1 className="page-title">Carga y Análisis de CVs</h1>
        <p className="page-subtitle">Sube los currículums en PDF. La IA extraerá los datos y evaluará su afinidad con la búsqueda.</p>
      </div>

      <div className="flex gap-6">
        <div style={{ flex: 2 }}>
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', border: '2px dashed var(--color-border)' }}>
                
                {!isUploading && !isProcessing ? (
                    <>
                        <div style={{ padding: '1.5rem', background: 'var(--color-bg-elevated)', borderRadius: '50%', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                            <UploadCloud size={48} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Arrastra tus archivos PDF aquí</h3>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>o haz clic para buscar en tu equipo (Máx 10 MB)</p>
                        
                        <button className="btn btn-primary" onClick={handleSimulateUpload}>
                            Simular Subida y Extracción IA
                        </button>
                        
                        {search.portfolioRequirement !== 'not_required' && (
                             <div className="mt-4 alert alert-info" style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left', width: '100%', maxWidth: '400px' }}>
                                <AlertCircle size={16} />
                                <span style={{ fontSize: '0.875rem' }}>Esta búsqueda requiere análisis de Portafolio ({search.portfolioType}). Asegúrate de incluir los links en el PDF.</span>
                             </div>
                        )}
                    </>
                ) : isUploading ? (
                     <>
                        <div className="animate-pulse" style={{ padding: '1.5rem', background: 'var(--color-bg-elevated)', borderRadius: '50%', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                            <UploadCloud size={48} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Subiendo archivos...</h3>
                        <div style={{ width: '100%', maxWidth: '300px', marginTop: '1rem' }}>
                            <div className="progress-bg">
                                <div className="progress-bar" style={{ width: '60%', background: 'var(--color-primary)' }}></div>
                            </div>
                        </div>
                     </>
                ) : (
                    <>
                        <div className="animate-pulse" style={{ padding: '1.5rem', background: 'var(--color-accent-light)', borderRadius: '50%', marginBottom: '1.5rem', color: 'var(--color-accent)' }}>
                            <FileText size={48} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>IA Procesando CVs...</h3>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Extrayendo estructura y evaluando...</p>
                        <div style={{ width: '100%', maxWidth: '300px', marginTop: '1rem' }}>
                            <div className="progress-bg">
                                <div className="progress-bar" style={{ width: '100%', background: 'var(--color-accent)' }}></div>
                            </div>
                        </div>
                     </>
                )}
            </div>
        </div>

        <div style={{ flex: 1 }}>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="mb-4" style={{ fontSize: '1.125rem' }}>¿Qué extrae la IA?</h3>
                <ul className="flex-col gap-3" style={{ listStyle: 'none' }}>
                    <li className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                        <CheckCircle2 size={16} color="var(--color-success)" /> Datos de contacto
                    </li>
                    <li className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                        <CheckCircle2 size={16} color="var(--color-success)" /> Línea de tiempo de experiencia
                    </li>
                    <li className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                        <CheckCircle2 size={16} color="var(--color-success)" /> Detección de seniority real
                    </li>
                    <li className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                        <CheckCircle2 size={16} color="var(--color-success)" /> Extracción de Hard/Soft Skills
                    </li>
                    <li className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                        <CheckCircle2 size={16} color="var(--color-success)" /> Análisis enlazado a Portafolios
                    </li>
                </ul>
                <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-sm)' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        <strong>Aviso de MVP:</strong> Esta pantalla simula el procesamiento PDF a JSON mediante un backend cognitivo de IA. Al hacer click se cargará un candidato ficticio ("Ana").
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default UploadCVs;
