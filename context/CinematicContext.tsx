import React, { createContext, useContext } from 'react';

export interface CinematicState {
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  lookAtX: number;
  lookAtY: number;
  lookAtZ: number;
  carRotY: number;
  carPosX: number;
  carPosZ: number;
  fov: number;
  enableOrbit: number;
}

export const defaultCinematicState: CinematicState = {
  cameraX: 0.2,
  cameraY: 1.15,
  cameraZ: 6.2,
  lookAtX: 0,
  lookAtY: 0.55,
  lookAtZ: 0,
  carRotY: -Math.PI / 2,
  carPosX: 0,
  carPosZ: 0,
  fov: 30,
  enableOrbit: 0,
};

const CinematicContext = createContext<React.MutableRefObject<CinematicState> | null>(null);

export function CinematicProvider({
  cinematicRef,
  children,
}: {
  cinematicRef: React.MutableRefObject<CinematicState>;
  children: React.ReactNode;
}) {
  return (
    <CinematicContext.Provider value={cinematicRef}>{children}</CinematicContext.Provider>
  );
}

export function useCinematicState() {
  const ctx = useContext(CinematicContext);
  if (!ctx) throw new Error('useCinematicState must be used within CinematicProvider');
  return ctx;
}
