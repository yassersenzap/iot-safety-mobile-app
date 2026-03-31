const eventTypeLabelMap: Record<string, string> = {
  normal_motion: 'Mouvement normal',
  abnormal_motion: 'Mouvement anormal',
  critical_impact: 'Impact critique',
  severe_collision: 'Collision sévère',
};

const capitalizeWords = (text: string): string => {
  return text
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const getEventTypeLabel = (eventType: string): string => {
  if (eventTypeLabelMap[eventType]) {
    return eventTypeLabelMap[eventType];
  }
  const normalized = eventType.replace(/[_-]+/g, ' ').trim().toLowerCase();
  if (!normalized) {
    return 'Événement inconnu';
  }
  return capitalizeWords(normalized);
};

