import React, { createContext, useContext, useState } from 'react';
import { PERSONAS, type PersonaConfig, type PersonaId } from '../data/home';

interface PersonaContextValue {
  personaId: PersonaId;
  persona: PersonaConfig;
  setPersonaId: (id: PersonaId) => void;
}

const PersonaContext = createContext<PersonaContextValue | undefined>(undefined);

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [personaId, setPersonaId] = useState<PersonaId>('student');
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
