import { Severity } from '@/types/telemetry';

export const severityLabel: Record<Severity, string> = {
  normal: 'Normal',
  leger: 'Léger',
  grave: 'Grave',
};

export const severityPriority: Record<Severity, number> = {
  normal: 1,
  leger: 2,
  grave: 3,
};

export const isCriticalSeverity = (severity: Severity, confirmed: boolean): boolean => {
  return severity === 'grave' && confirmed;
};

export const isWarningSeverity = (severity: Severity, confirmed: boolean): boolean => {
  return severity === 'leger' && confirmed;
};
