# Mobile App - Accidentologie Vehicule (Expo / React Native)

Je suis etudiant en SITD a la FST de Settat, et cette application mobile est l'interface de monitoring en temps reel de mon projet IoT de detection d'accident de vehicule.

L'app se connecte a Firebase Realtime Database pour afficher:
- l'etat courant du vehicule via `currentStatus/latest`
- l'historique des incidents via `events`
- les vues de supervision, monitoring capteurs, incidents et urgence

## Stack technique

- React Native avec Expo Go
- TypeScript (strict)
- Expo Router (navigation tabs + stack)
- Zustand (store global)
- Firebase Realtime Database
- Expo Location / Linking / Clipboard

## Lancer le projet

1. Installer les dependances:

```bash
npm install
```

2. Creer le fichier d'environnement:

```bash
cp .env.example .env
```

3. Renseigner les variables Firebase dans `.env` (meme projet que le dashboard web).

4. Demarrer Expo:

```bash
npx expo start
```

5. Ouvrir Expo Go sur le telephone et scanner le QR code affiche dans le terminal.

Si le QR ne se connecte pas sur iPhone/reseau campus:

```bash
npm run start:tunnel
```

## Variables d'environnement attendues

```env
EXPO_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
EXPO_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:abcdef123456
EXPO_PUBLIC_EMERGENCY_CONTACT_NUMBER=112
```

## Structure principale

```txt
app/
src/components/
src/config/
src/features/
src/hooks/
src/lib/
src/services/
src/store/
src/theme/
src/types/
src/utils/
```

## Verification rapide avant push

```bash
npm run typecheck
npx expo install --check
npx expo-doctor
```

Note: ne jamais push le fichier `.env` (seulement `.env.example`).
