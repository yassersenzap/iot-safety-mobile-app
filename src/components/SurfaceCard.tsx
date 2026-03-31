import { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

interface SurfaceCardProps extends PropsWithChildren {
  tone?: 'default' | 'soft' | 'critical' | 'info';
}

const toneStyle = {
  default: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  soft: {
    backgroundColor: colors.surfaceSoft,
    borderColor: colors.borderSoft,
  },
  critical: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger,
  },
  info: {
    backgroundColor: colors.infoSoft,
    borderColor: colors.info,
  },
} as const;

export const SurfaceCard = ({ children, tone = 'default' }: SurfaceCardProps) => {
  return <View style={[styles.card, toneStyle[tone]]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 4,
  },
});
