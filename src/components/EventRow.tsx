import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import { IncidentEvent } from '@/types/telemetry';
import { getEventTypeLabel } from '@/utils/eventType';
import { formatBoolean, formatIncidentTime } from '@/utils/format';

import { SeverityBadge } from './SeverityBadge';

interface EventRowProps {
  event: IncidentEvent;
  onPress: () => void;
}

export const EventRow = ({ event, onPress }: EventRowProps) => {
  return (
    <Pressable style={({ pressed }) => [styles.container, { opacity: pressed ? 0.8 : 1 }]} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <SeverityBadge severity={event.severity} />
          <Text style={styles.confirmed}>{formatBoolean(event.confirmed)}</Text>
        </View>
        <Text style={styles.time}>{formatIncidentTime(event.createdAt || event.timestampMs)}</Text>
      </View>
      <Text style={styles.title}>{getEventTypeLabel(event.eventType)}</Text>
      <Text style={styles.zone}>Zone {event.zoneId}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta} numberOfLines={2}>
          Device ID : {event.deviceId}
        </Text>
        <Text style={styles.meta}>accMag {event.accMag.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceSoft,
    padding: spacing.lg,
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  confirmed: {
    color: colors.textMuted,
    fontSize: 12,
  },
  time: {
    color: colors.textMuted,
    fontSize: 12,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 23,
  },
  zone: {
    color: colors.info,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 12,
    flex: 1,
  },
});
