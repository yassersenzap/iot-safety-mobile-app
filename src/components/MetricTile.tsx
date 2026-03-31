import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

interface MetricTileProps {
  label: string;
  value: string;
  unit?: string;
  hint?: string;
  emphasis?: 'default' | 'info' | 'warning' | 'danger';
}

const emphasisStyles = {
  default: {
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    valueColor: colors.textPrimary,
  },
  info: {
    borderColor: colors.info,
    backgroundColor: colors.infoSoft,
    valueColor: colors.info,
  },
  warning: {
    borderColor: colors.warning,
    backgroundColor: colors.warningSoft,
    valueColor: colors.warning,
  },
  danger: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerSoft,
    valueColor: colors.danger,
  },
} as const;

export const MetricTile = ({ label, value, unit, hint, emphasis = 'default' }: MetricTileProps) => {
  const tone = emphasisStyles[emphasis];

  return (
    <View style={[styles.tile, { borderColor: tone.borderColor, backgroundColor: tone.backgroundColor }]}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color: tone.valueColor }]}>{value}</Text>
        {unit ? <Text style={styles.unit}>{unit}</Text> : null}
      </View>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minWidth: '47%',
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.xs,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  value: {
    fontWeight: '700',
    fontSize: typography.metric,
  },
  unit: {
    color: colors.textSecondary,
    fontSize: 13,
    marginBottom: 4,
  },
  hint: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
});
