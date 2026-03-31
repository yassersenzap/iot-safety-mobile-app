import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import { Severity } from '@/types/telemetry';
import { severityLabel } from '@/utils/severity';

interface SeverityBadgeProps {
  severity: Severity;
}

const badgeColorBySeverity: Record<Severity, string> = {
  normal: colors.success,
  leger: colors.warning,
  grave: colors.danger,
};

const badgeBackgroundBySeverity: Record<Severity, string> = {
  normal: colors.successSoft,
  leger: colors.warningSoft,
  grave: colors.dangerSoft,
};

export const SeverityBadge = ({ severity }: SeverityBadgeProps) => {
  return (
    <View
      style={[
        styles.badge,
        {
          borderColor: badgeColorBySeverity[severity],
          backgroundColor: badgeBackgroundBySeverity[severity],
        },
      ]}
    >
      <Text style={[styles.text, { color: badgeColorBySeverity[severity] }]}>{severityLabel[severity]}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.xl,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
