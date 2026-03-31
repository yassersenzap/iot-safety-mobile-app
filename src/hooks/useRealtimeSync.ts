import { useEffect } from 'react';

import { subscribeCurrentStatus, subscribeIncidents } from '@/services/rtdb';
import { useTelemetryStore } from '@/store/telemetryStore';

export const useRealtimeSync = (): void => {
  useEffect(() => {
    useTelemetryStore.getState().setCurrentLoading(true);
    useTelemetryStore.getState().setIncidentsLoading(true);

    const unsubscribeCurrent = subscribeCurrentStatus(
      (data) => useTelemetryStore.getState().setCurrentStatus(data),
      (error) => useTelemetryStore.getState().setCurrentError(error)
    );

    const unsubscribeEvents = subscribeIncidents(
      (events) => useTelemetryStore.getState().setIncidents(events),
      (error) => useTelemetryStore.getState().setIncidentsError(error)
    );

    return () => {
      unsubscribeCurrent();
      unsubscribeEvents();
    };
  }, []);
};

