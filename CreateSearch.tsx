import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { ArrowLeft, Save, Briefcase, Sliders, AlertCircle } from 'lucide-react';
import type { JobSearch, RecruiterPreferences, ToleranceLevel, PreferenceLevel, PortfolioType } from '../types';

const CreateSearch: React.FC = () => {
  const navigate = useNavigate();
  const { addSearch } = useApp();

  // Job Search Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mandatoryReqs, setMandatoryReqs] = useState('');
  const [desirableReqs, setDesirableReqs] = useState('');
  const [minExperience, setMinExperience] = useState<number>(0);
  const [education, setEducation] = useState('');
  const [skills, setSkills] = useState('');
  const [portfolioReq, setPortfolioReq] = useState<'not_required' | 'desirable' | 'mandatory'>('not_required');
  const [portfolioType, setPortfolioType] = useState<PortfolioType | 'other'>('other');

  // Recruiter Preferences Fields
  const [tolerance, setTolerance] = useState<ToleranceLevel>('medium');
  const [achievements, setAchievements] = useState<ToleranceLevel>('medium');
  const [sectorPref, setSectorPref] = useState('');
  const [profilePref, setProfilePref] = useState<PreferenceLevel>('neutral');
  const [qualitativeObs, setQualitativeObs] = useState('');

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!title.trim()) return setError('El título del puesto es obligatorio.');
    if (!description.trim()) return setError('La descripción es obligatoria.');
    if (!mandatoryReqs.trim()) return setError('Al menos un requisito obligatorio es necesario.');
    if (minExperience < 0) return setError('La experiencia mínima no puede ser negativa.');

    const newSearchId = `search-${Date.now()}`;
    
    const newSearch: JobSearch = {
      id: newSearchId,
      title: title.trim(),
      description: description.trim(),
      status: 'active',
      mandatoryRequirements: mandatoryReqs.split(',').map(s => s.trim()).filter(Boolean),
      desirableRequirements: desirableReqs.split(',').map(s => s.trim()).filter(Boolean),
      minimumExperienceYears: minExperience,
      requiredEducation: education.trim(),
      requiredSkills: skills.split(',').map(s => s.trim()).filter(Boolean),
      portfolioRequirement: portfolioReq,
      portfolioType: portfolioReq !== 'not_required' ? (portfolioType as PortfolioType) : null,
      createdAt: new Date().toISOString()
    };

    const newPrefsId = `pref-${Date.now()}`;
    const newPrefs: RecruiterPreferences = {
      id: newPrefsId,
      jobSearchId: newSearchId,
      toleranceForJobChanges: tolerance,
      importanceOfAchievements: achievements,
      sectorPreference: sectorPref.split(',').map(s => s.trim()).filter(Boolean),
      profilePreference: profilePref,
      flexibilityOnNonMandatory: true,
      redFlagsToDetect: [],
      positiveSignalsToPrioritize: [],
      qualitativeObservations: qualitativeObs.trim(),
      dimensionWeights: {
        education: 15,
        experience: 35,
        techSkills: 30,
        softSkills: 10,
        stability: 10,
        portfolio: portfolioReq !== 'not_required' ? 20 : 0
      }
    };

    addSearch(newSearch, newPrefs);
    navigate(`/searches/${newSearchId}`);
  };

  return (
    <div className="animate-fade-in pb-12">
      <div className="mb-4">
        <Link to="/searches" className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', border: 'none' }}>
           <ArrowLeft size={16} /> Volver a Búsquedas
        </Link>
      </div>

      <div className="page-header">
        <h1 className="page-title">Nueva Búsqueda</h1>
        <p className="page-subtitle">Define el perfil objetivo y las preferencias de evaluación para la IA.</p>
      </div>

      {error && (
        <div className="alert alert-danger mb-6">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex-col gap-6">
        <div className="flex gap-6">
          {/* Objective Requirements */}
          <div className="glass-panel" style={{ flex: 1, padding: '2rem' }}>
             <h3 className="flex items-center gap-2 mb-6" style={{ fontSize: '1.25rem', color: 'var(--color-primary)' }}>
                <Briefcase size={20} /> Requisitos Objetivos
             </h3>

             <div className="form-group">
                <label className="form-label">Título del puesto *</label>
                <input type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="Ej: Senior React Developer" />
             </div>

             <div className="form-group">
                <label className="form-label">Descripción *</label>
                <textarea className="form-textarea" rows={3} value={description} onChange={e => setDescription(e.target.value)} placeholder="Breve resumen del rol..." />
             </div>

             <div className="form-group">
                <label className="form-label">Requisitos Obligatorios *</label>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>Separados por comas.</p>
                <textarea className="form-textarea" rows={2} value={mandatoryReqs} onChange={e => setMandatoryReqs(e.target.value)} placeholder="Ej: 5 años en JS, Inglés C1" />
             </div>

             <div className="form-group">
                <label className="form-label">Requisitos Deseables</label>
                <textarea className="form-textarea" rows={2} value={desirableReqs} onChange={e => setDesirableReqs(e.target.value)} placeholder="Ej: Node.js, AWS" />
             </div>

             <div className="flex gap-4">
                 <div className="form-group" style={{ flex: 1 }}>
                    <label className="form-label">Experiencia Mínima (años) *</label>
                    <input type="number" min="0" className="form-input" value={minExperience} onChange={e => setMinExperience(Number(e.target.value))} />
                 </div>
                 <div className="form-group" style={{ flex: 1 }}>
                    <label className="form-label">Formación Requerida</label>
                    <input type="text" className="form-input" value={education} onChange={e => setEducation(e.target.value)} placeholder="Ej: Ingeniería Informática" />
                 </div>
             </div>

             <div className="form-group">
                <label className="form-label">Habilidades (Skills)</label>
                <input type="text" className="form-input" value={skills} onChange={e => setSkills(e.target.value)} placeholder="Ej: React, TypeScript, Vite" />
             </div>

             <div className="flex gap-4">
                 <div className="form-group" style={{ flex: 1 }}>
                    <label className="form-label">¿Requiere Portafolio?</label>
                    <select className="form-select" value={portfolioReq} onChange={e => setPortfolioReq(e.target.value as any)}>
                        <option value="not_required">No requerido</option>
                        <option value="desirable">Deseable</option>
                        <option value="mandatory">Obligatorio</option>
                    </select>
                 </div>
                 {portfolioReq !== 'not_required' && (
                     <div className="form-group" style={{ flex: 1 }}>
                        <label className="form-label">Tipo de Portafolio</label>
                        <select className="form-select" value={portfolioType} onChange={e => setPortfolioType(e.target.value as any)}>
                            <option value="graphic_design">Diseño Gráfico / UI</option>
                            <option value="digital_content">Contenido Digital / Copy</option>
                            <option value="video_editing">Edición de Video</option>
                            <option value="architecture">Arquitectura / 3D</option>
                            <option value="art_illustration">Arte / Ilustración</option>
                            <option value="other">Otro (Software, etc)</option>
                        </select>
                     </div>
                 )}
             </div>
          </div>

          {/* Subjective Preferences */}
          <div className="glass-panel" style={{ flex: 1, padding: '2rem' }}>
             <h3 className="flex items-center gap-2 mb-6" style={{ fontSize: '1.25rem', color: 'var(--color-accent)' }}>
                <Sliders size={20} /> Preferencias del Seleccionador
             </h3>

             <div className="form-group">
                <label className="form-label">Tolerancia a cambios de empleo</label>
                <select className="form-select" value={tolerance} onChange={e => setTolerance(e.target.value as ToleranceLevel)}>
                    <option value="low">Baja (Penalizar alta rotación)</option>
                    <option value="medium">Media</option>
                    <option value="high">Alta (No penalizar)</option>
                </select>
             </div>

             <div className="form-group">
                <label className="form-label">Importancia de logros</label>
                <select className="form-select" value={achievements} onChange={e => setAchievements(e.target.value as ToleranceLevel)}>
                    <option value="low">Baja</option>
                    <option value="medium">Media</option>
                    <option value="high">Alta</option>
                </select>
             </div>

             <div className="form-group">
                <label className="form-label">Preferencia de perfil</label>
                <select className="form-select" value={profilePref} onChange={e => setProfilePref(e.target.value as PreferenceLevel)}>
                    <option value="specialist">Especialista</option>
                    <option value="generalist">Generalista</option>
                    <option value="neutral">Neutral</option>
                </select>
             </div>

             <div className="form-group">
                <label className="form-label">Preferencia de sector</label>
                <input type="text" className="form-input" value={sectorPref} onChange={e => setSectorPref(e.target.value)} placeholder="Ej: Fintech, E-commerce (separado por comas)" />
             </div>

             <div className="form-group">
                <label className="form-label">Observaciones Cualitativas</label>
                <textarea className="form-textarea" rows={4} value={qualitativeObs} onChange={e => setQualitativeObs(e.target.value)} placeholder="Notas para que la IA considere al evaluar..." />
             </div>
          </div>
        </div>

        <div className="flex justify-end mt-4">
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
                <Save size={20} /> Crear Búsqueda
            </button>
        </div>
      </form>
    </div>
  );
};

export default CreateSearch;
