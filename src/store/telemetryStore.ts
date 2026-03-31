import { create } from 'zustand';

import { CurrentStatus, IncidentEvent } from '@/types/telemetry';

interface TelemetryState {
  currentStatus: CurrentStatus | null;
  incidents: IncidentEvent[];
  isCurrentLoading: boolean;
  isIncidentsLoading: boolean;
  currentError: string | null;
  incidentsError: string | null;
  setCurrentLoading: (loading: boolean) => void;
  setIncidentsLoading: (loading: boolean) => void;
  setCurrentStatus: (status: CurrentStatus | null) => void;
  setIncidents: (events: IncidentEvent[]) => void;
  setCurrentError: (error: string | null) => void;
  setIncidentsError: (error: string | null) => void;
}

export const useTelemetryStore = create<TelemetryState>((set) => ({
  currentStatus: null,
  incidents: [],
  isCurrentLoading: true,
  isIncidentsLoading: true,
  currentError: null,
  incidentsError: null,
  setCurrentLoading: (loading) => set({ isCurrentLoading: loading }),
  setIncidentsLoading: (loading) => set({ isIncidentsLoading: loading }),
  setCurrentStatus: (status) => set({ currentStatus: status, currentError: null, isCurrentLoading: false }),
  setIncidents: (events) => set({ incidents: events, incidentsError: null, isIncidentsLoading: false }),
  setCurrentError: (error) => set({ currentError: error, isCurrentLoading: false }),
  setIncidentsError: (error) => set({ incidentsError: error, isIncidentsLoading: false }),
}));

