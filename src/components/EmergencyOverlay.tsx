import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import { getEventTypeLabel } from '@/utils/eventType';
import { isCriticalSeverity } from '@/utils/severity';

import { EmergencyActions } from './EmergencyActions';
import { PrimaryAction } from './PrimaryAction';
import { SeverityBadge } from './SeverityBadge';
import { usePhoneLocation } from '@/hooks/usePhoneLocation';
import { useTelemetryStore } from '@/store/telemetryStore';

export const EmergencyOverlay = () => {
  const currentStatus = useTelemetryStore((state) => state.currentStatus);
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const lastCriticalKeyRef = useRef<string | null>(null);
  const { location, isLoading, requestAndCaptureLocation } = usePhoneLocation();

  const isCritical = Boolean(currentStatus && isCriticalSeverity(currentStatus.severity, currentStatus.confirmed));

  const criticalKey = useMemo(() => {
    if (!currentStatus) {
      return null;
    }
    return `${currentStatus.severity}-${currentStatus.confirmed}-${currentStatus.updatedAt}-${currentStatus.timestampMs}`;
  }, [currentStatus]);

  useEffect(() => {
    if (!isCritical || !criticalKey) {
      return;
    }

    if (criticalKey !== lastCriticalKeyRef.current) {
      lastCriticalKeyRef.current = criticalKey;
      setVisible(true);
    }
  }, [criticalKey, isCritical]);

  if (!currentStatus || !isCritical) {
    return null;
  }

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={() => setVisible(false)}>
      <View style={styles.backdrop}>
        <View style={styles.panel}>
          <Text style={styles.kicker}>Alerte prioritaire</Text>
          <SeverityBadge severity="grave" />
          <Text style={styles.title}>Incident grave confirmé détecté</Text>
          <Text style={styles.body}>
            Type : {getEventTypeLabel(currentStatus.eventType)} - Zone : {currentStatus.zoneId} - Device ID :
            {` ${currentStatus.deviceId}`}
          </Text>
          <EmergencyActions
            source={currentStatus}
            location={location}
            onRefreshLocation={requestAndCaptureLocation}
            locationLoading={isLoading}
          />
          <View style={styles.footer}>
            <PrimaryAction
              label="Ouvrir la vue d'urgence"
              variant="danger"
              onPress={() => {
                setVisible(false);
                router.push('/emergency');
              }}
            />
            <PrimaryAction label="Fermer" variant="ghost" onPress={() => setVisible(false)} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(1, 4, 11, 0.75)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  panel: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.24,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  kicker: {
    color: '#FFB4AE',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    fontSize: 12,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 21,
  },
  body: {
    color: colors.textSecondary,
    lineHeight: 20,
  },
  footer: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
});
