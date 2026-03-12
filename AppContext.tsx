import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { JobSearch, RecruiterPreferences, Candidate, EvaluationResult } from '../types';
import { mockSearches, mockPreferences, mockCandidates, mockEvaluations } from '../data/mockData';
import { evaluateCandidate } from '../utils/scoringEngine';

interface AppState {
  searches: JobSearch[];
  preferences: Record<string, RecruiterPreferences>;
  candidates: Candidate[];
  evaluations: EvaluationResult[];
  
  activeSearchId: string | null;
  setActiveSearchId: (id: string | null) => void;
  
  addSearch: (search: JobSearch, pref: RecruiterPreferences) => void;
  updatePreferences: (searchId: string, pref: RecruiterPreferences) => void;
  addCandidate: (candidate: Candidate) => void;
  evaluateCandidatesForSearch: (searchId: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [searches, setSearches] = useState<JobSearch[]>(mockSearches);
  const [preferences, setPreferences] = useState<Record<string, RecruiterPreferences>>(mockPreferences);
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  const [evaluations, setEvaluations] = useState<EvaluationResult[]>(mockEvaluations);
  const [activeSearchId, setActiveSearchId] = useState<string | null>(null);

  const addSearch = (search: JobSearch, pref: RecruiterPreferences) => {
    setSearches([...searches, search]);
    setPreferences({ ...preferences, [search.id]: pref });
  };

  const updatePreferences = (searchId: string, pref: RecruiterPreferences) => {
    setPreferences({ ...preferences, [searchId]: pref });
    // Re-evaluate if preferences change
    evaluateCandidatesForSearch(searchId, { ...preferences, [searchId]: pref });
  };

  const addCandidate = (candidate: Candidate) => {
    setCandidates([...candidates, candidate]);
  };

  const evaluateCandidatesForSearch = (searchId: string, customPrefs?: Record<string, RecruiterPreferences>) => {
    const search = searches.find(s => s.id === searchId);
    const prefsToUse = customPrefs || preferences;
    const pref = prefsToUse[searchId];
    
    if (!search || !pref) return;

    // Simulate AI processing delay
    setTimeout(() => {
        const newEvals = candidates.map(c => evaluateCandidate(c, search, pref));
        
        setEvaluations(prev => {
           // Remove old evaluations for this search
           const filtered = prev.filter(e => e.jobSearchId !== searchId);
           return [...filtered, ...newEvals];
        });
    }, 800);
  };

  return (
    <AppContext.Provider value={{
      searches,
      preferences,
      candidates,
      evaluations,
      activeSearchId,
      setActiveSearchId,
      addSearch,
      updatePreferences,
      addCandidate,
      evaluateCandidatesForSearch
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
