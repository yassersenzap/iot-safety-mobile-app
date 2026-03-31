import * as Clipboard from 'expo-clipboard';
import * as Linking from 'expo-linking';
import { Alert, Share, StyleSheet, Text, View } from 'react-native';

import { EMERGENCY_ASSISTANCE_NUMBER, buildTelLink } from '@/config/emergency';
import { colors, spacing } from '@/theme';
import { CurrentStatus, IncidentEvent, PhoneLocation } from '@/types/telemetry';
import { buildAlertMessage, buildMapsUrl } from '@/utils/alertMessage';

import { PrimaryAction } from './PrimaryAction';
import { SurfaceCard } from './SurfaceCard';

type AlertSource = CurrentStatus | IncidentEvent;

interface EmergencyActionsProps {
  source: AlertSource;
  location: PhoneLocation | null;
  onRefreshLocation: () => Promise<PhoneLocation | null>;
  locationLoading?: boolean;
}

export const EmergencyActions = ({
  source,
  location,
  onRefreshLocation,
  locationLoading = false,
}: EmergencyActionsProps) => {
  const alertMessage = buildAlertMessage(source, location);

  const handleShare = async () => {
    await Share.share({ message: alertMessage });
  };

  const handleCopy = async () => {
    await Clipboard.setStringAsync(alertMessage);
    Alert.alert('Message copié', "Le message d'alerte est prêt dans le presse-papiers.");
  };

  const handleOpenMaps = async () => {
    if (!location) {
      Alert.alert('Position indisponible', "Rafraîchissez d'abord la position du téléphone.");
      return;
    }

    const mapsUrl = buildMapsUrl(location);
    const canOpen = await Linking.canOpenURL(mapsUrl);
    if (!canOpen) {
      Alert.alert('Erreur', "Impossible d'ouvrir Google Maps sur cet appareil.");
      return;
    }

    await Linking.openURL(mapsUrl);
  };

  const handleCallEmergency = async () => {
    const telLink = buildTelLink(EMERGENCY_ASSISTANCE_NUMBER);
    const canOpen = await Linking.canOpenURL(telLink);
    if (!canOpen) {
      Alert.alert('Appel indisponible', "Impossible d'ouvrir l'appel téléphonique sur cet appareil.");
      return;
    }
    await Linking.openURL(telLink);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Actions d'urgence</Text>

      <View style={styles.primaryActions}>
        <PrimaryAction
          label={`Appeler assistance (${EMERGENCY_ASSISTANCE_NUMBER})`}
          variant="danger"
          onPress={handleCallEmergency}
        />
        <PrimaryAction label="Partager l'alerte" variant="primary" onPress={handleShare} />
      </View>

      <View style={styles.secondaryActions}>
        <PrimaryAction label="Copier le message" variant="ghost" onPress={handleCopy} />
        <PrimaryAction
          label="Rafraîchir la position"
          variant="ghost"
          onPress={onRefreshLocation}
          loading={locationLoading}
        />
        <PrimaryAction
          label={location ? 'Ouvrir Maps' : 'Maps indisponible'}
          variant="ghost"
          onPress={handleOpenMaps}
          disabled={!location}
        />
      </View>

      <SurfaceCard tone="soft">
        <Text style={styles.previewTitle}>Message prêt à partager</Text>
        <Text style={styles.preview} selectable>
          {alertMessage}
        </Text>
      </SurfaceCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 17,
  },
  primaryActions: {
    gap: spacing.sm,
  },
  secondaryActions: {
    gap: spacing.sm,
  },
  previewTitle: {
    color: colors.info,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontWeight: '700',
    fontSize: 12,
  },
  preview: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
});

