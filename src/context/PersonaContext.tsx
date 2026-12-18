import React, { createContext, useContext, useState } from 'react';
import { PERSONAS, type PersonaConfig, type PersonaId } from '../data/home';

interface PersonaContextValue {
  personaId: PersonaId;
  persona: PersonaConfig;
  setPersonaId: (id: PersonaId) => void;
}

const PersonaContext = createContext<PersonaContextValue | undefined>(undefined);
const STORAGE_KEY = 'interactup_selected_persona';

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [personaId, setPersonaIdState] = useState<PersonaId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as PersonaId | null;
      if (saved && PERSONAS.some((p) => p.id === saved)) return saved;
    } catch {
      // Ignore
    }
    return 'student';
  });

  const setPersonaId = (id: PersonaId) => {
    setPersonaIdState(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore
    }
  };

  const persona = PERSONAS.find((p) => p.id === personaId) || PERSONAS[0];

  return (
    <PersonaContext.Provider value={{ personaId, persona, setPersonaId }}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona(): PersonaContextValue {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error('usePersona must be used within PersonaProvider');
  return ctx;
}
