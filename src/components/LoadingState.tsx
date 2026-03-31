import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';

interface LoadingStateProps {
  label?: string;
}

export const LoadingState = ({ label = 'Chargement des données...' }: LoadingStateProps) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.info} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xxxl,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
    letterSpacing: 0.2,
  },
});
