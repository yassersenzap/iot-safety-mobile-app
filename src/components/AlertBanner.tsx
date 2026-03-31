import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import { Severity } from '@/types/telemetry';

interface AlertBannerProps {
  severity: Exclude<Severity, 'normal'>;
  message: string;
}

const bannerBySeverity: Record<Exclude<Severity, 'normal'>, { bg: string; border: string; title: string }> = {
  leger: {
    bg: colors.warningSoft,
    border: colors.warning,
    title: 'Alerte niveau léger',
  },
  grave: {
    bg: colors.dangerSoft,
    border: colors.danger,
    title: 'Alerte critique',
  },
};

export const AlertBanner = ({ severity, message }: AlertBannerProps) => {
  const tone = bannerBySeverity[severity];

  return (
    <View style={[styles.container, { backgroundColor: tone.bg, borderColor: tone.border }]}>
      <Text style={[styles.title, { color: tone.border }]}>{tone.title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.xs,
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  title: {
    fontWeight: '700',
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  message: {
    color: colors.textPrimary,
    fontSize: 14,
    lineHeight: 21,
  },
});
