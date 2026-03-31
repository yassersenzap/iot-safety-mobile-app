import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';

interface InfoPairProps {
  label: string;
  value: string;
}

export const InfoPair = ({ label, value }: InfoPairProps) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label} numberOfLines={2}>
        {label}
      </Text>
      <Text style={styles.value} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },
  value: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
    flex: 1,
    textAlign: 'right',
    lineHeight: 19,
  },
});
