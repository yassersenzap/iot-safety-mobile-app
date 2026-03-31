export const EMERGENCY_ASSISTANCE_NUMBER =
  process.env.EXPO_PUBLIC_EMERGENCY_CONTACT_NUMBER?.trim() || '112';

export const buildTelLink = (phoneNumber: string): string => {
  return `tel:${phoneNumber}`;
};

