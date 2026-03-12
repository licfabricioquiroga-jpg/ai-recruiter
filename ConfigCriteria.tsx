import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { ArrowLeft, Save, Sliders, AlertTriangle, Lightbulb } from 'lucide-react';
import type { RecruiterPreferences, ToleranceLevel, PreferenceLevel } from '../types';

const ConfigCriteria: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { searches, preferences, updatePreferences } = useApp();

  const search = searches.find(s => s.id === id);
  const initialPrefs = preferences[id || ''];

  const [prefs, setPrefs] = useState<RecruiterPreferences | null>(null);

  useEffect(() => {
    if (initialPrefs) {
      setPrefs({ ...initialPrefs });
    }
  }, [initialPrefs]);

  if (!search || !prefs) {
    return <div className="p-8">Cargando configuración...</div>;
  }

  const handleSave = () => {
    updatePreferences(search.id, prefs);
    navigate(`/searches/${search.id}`);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <Link to={`/searches/${search.id}`} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', border: 'none' }}>
           <ArrowLeft size={16} /> Volver a {search.title}
        </Link>
      </div>

      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="page-title">Configuración del Criterio IA</h1>
          <p className="page-subtitle">Ajusta cómo la IA debe interpretar y priorizar a los candidatos para esta búsqueda.</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave}>
          <Save size={18} />
          Guardar Configuración
        </button>
      </div>

      <div className="flex gap-6">
        {/* Left Column: Sliders and Toggles */}
        <div style={{ flex: 2 }} className="flex-col gap-6">
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="flex items-center gap-2 mb-4" style={{ fontSize: '1.125rem', color: 'var(--color-primary)' }}>
                    <Sliders size={20} />
                    Ajustes de Tolerancia y Perfil
                </h3>

                <div className="form-group">
                    <label className="form-label">Tolerancia a cambios frecuentes de empleo</label>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                        Define qué tan estricta debe ser la IA al penalizar candidatos con alta rotación.
                    </p>
                    <select 
                        className="form-select"
                        value={prefs.toleranceForJobChanges}
                        onChange={(e) => setPrefs({...prefs, toleranceForJobChanges: e.target.value as ToleranceLevel})}
                    >
                        <option value="low">Baja (Penalizar fuertemente menos de 1.5 años en promedio)</option>
                        <option value="medium">Media (Penalizar levemente)</option>
                        <option value="high">Alta (Común en el sector, no penalizar)</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Importancia de logros cuantificables</label>
                    <select 
                        className="form-select"
                        value={prefs.importanceOfAchievements}
                        onChange={(e) => setPrefs({...prefs, importanceOfAchievements: e.target.value as ToleranceLevel})}
                    >
                        <option value="low">Baja (No es prioridad)</option>
                        <option value="medium">Media (Suma puntos si los hay)</option>
                        <option value="high">Alta (Penalizar si el CV es puramente descriptivo)</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Preferencia de Perfil</label>
                    <select 
                        className="form-select"
                        value={prefs.profilePreference}
                        onChange={(e) => setPrefs({...prefs, profilePreference: e.target.value as PreferenceLevel})}
                    >
                        <option value="specialist">Especialista (Alta profundidad en pocas tecnologías)</option>
                        <option value="generalist">Generalista (Versatilidad en múltiples áreas)</option>
                        <option value="neutral">Neutral (Sin preferencia fuerte)</option>
                    </select>
                </div>

                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', marginTop: '1rem', gap: '1rem' }}>
                    <input 
                        type="checkbox" 
                        id="flexibility"
                        checked={prefs.flexibilityOnNonMandatory}
                        onChange={(e) => setPrefs({...prefs, flexibilityOnNonMandatory: e.target.checked})}
                        style={{ width: '1.2rem', height: '1.2rem', accentColor: 'var(--color-primary)' }}
                    />
                    <div>
                         <label htmlFor="flexibility" className="form-label" style={{ marginBottom: 0 }}>Flexibilidad en requisitos deseables</label>
                         <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                             Si se activa, un candidato muy fuerte puede avanzar aunque le falten requisitos no excluyentes.
                         </p>
                    </div>
                </div>
            </div>

             <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="flex items-center gap-2 mb-4" style={{ fontSize: '1.125rem' }}>
                    Pesos de las Dimensiones (Total: 100%)
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                    Ajusta cuánta importancia relativa tiene cada área en el score final.
                </p>

                {Object.entries(prefs.dimensionWeights).map(([key, value]) => {
                    const labels: Record<string, string> = {
                        education: 'Formación Académica',
                        experience: 'Experiencia Laboral',
                        techSkills: 'Conocimientos Técnicos',
                        softSkills: 'Competencias / Soft Skills',
                        stability: 'Estabilidad Laboral',
                        portfolio: 'Portafolio / Calidad visual'
                    };
                    
                    // Don't show portfolio slider if search doesn't require it
                    if (key === 'portfolio' && search.portfolioRequirement === 'not_required') return null;

                    return (
                        <div key={key} className="form-group mb-4">
                            <div className="flex justify-between mb-1">
                                <label className="form-label">{labels[key]}</label>
                                <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{value}%</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={value}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value);
                                    setPrefs({
                                        ...prefs,
                                        dimensionWeights: { ...prefs.dimensionWeights, [key]: val }
                                    });
                                }}
                                style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                            />
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Right Column: Text inputs and tags */}
        <div style={{ flex: 1 }} className="flex-col gap-6">
             <div className="glass-panel" style={{ padding: '1.5rem', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
                <h3 className="flex items-center gap-2 mb-4" style={{ fontSize: '1.125rem', color: 'var(--color-warning)' }}>
                    <AlertTriangle size={20} />
                    Alertas a Detectar
                </h3>
                <div className="form-group">
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                        Ingresa red flags separados por comas.
                    </p>
                    <textarea 
                        className="form-textarea" 
                        rows={3}
                        value={prefs.redFlagsToDetect.join(', ')}
                        onChange={(e) => setPrefs({...prefs, redFlagsToDetect: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                        placeholder="Ej: Brechas laborales > 6 meses, degradación de puesto"
                    ></textarea>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                <h3 className="flex items-center gap-2 mb-4" style={{ fontSize: '1.125rem', color: 'var(--color-success)' }}>
                    <Lightbulb size={20} />
                    Señales Positivas
                </h3>
                 <div className="form-group">
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                        Ingresa señales que suban el score (separadas por comas).
                    </p>
                    <textarea 
                        className="form-textarea" 
                        rows={3}
                        value={prefs.positiveSignalsToPrioritize.join(', ')}
                        onChange={(e) => setPrefs({...prefs, positiveSignalsToPrioritize: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                        placeholder="Ej: Open Source, Premios, Mentoría"
                    ></textarea>
                </div>
            </div>

             <div className="alert alert-info" style={{ marginBottom: '1.5rem' }}>
                <Lightbulb size={16} style={{ flexShrink: 0 }} />
                <p style={{ fontSize: '0.875rem', color: 'var(--color-warning-dark)' }}>
                    Las observaciones cualitativas son procesadas por la IA para refinar el análisis, pero no afectan directamente el score numérico.
                </p>
            </div>
             <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="mb-4" style={{ fontSize: '1.125rem' }}>Observaciones del Seleccionador</h3>
                 <div className="form-group">
                    <textarea 
                        className="form-textarea" 
                        rows={5}
                        value={prefs.qualitativeObservations}
                        onChange={(e) => setPrefs({...prefs, qualitativeObservations: e.target.value})}
                        placeholder="Instrucciones en texto libre sobre cómo analizar cualitativamente a los candidatos..."
                    ></textarea>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigCriteria;
