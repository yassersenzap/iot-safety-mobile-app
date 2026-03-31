import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '@/theme';

interface PrimaryActionProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'danger' | 'ghost';
}

export const PrimaryAction = ({
  label,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
}: PrimaryActionProps) => {
  const theme = variantTheme[variant];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: theme.backgroundColor,
          borderColor: theme.borderColor,
          opacity: pressed || disabled || loading ? 0.82 : 1,
        },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? <ActivityIndicator color={theme.textColor} /> : <Text style={[styles.label, { color: theme.textColor }]}>{label}</Text>}
    </Pressable>
  );
};

const variantTheme = {
  primary: {
    backgroundColor: colors.info,
    borderColor: colors.info,
    textColor: '#031725',
  },
  danger: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
    textColor: '#FFFFFF',
  },
  ghost: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.borderSoft,
    textColor: colors.textPrimary,
  },
} as const;

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    borderRadius: radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
