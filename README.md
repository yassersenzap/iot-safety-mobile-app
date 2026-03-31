# IoT Safety Vehicle Sentinel - Mobile Application

A production-minded academic mobile client designed to receive real-time vehicle crash alerts from the cloud, display impact severity, and provide immediate emergency contact actions.

This app is developed by **Yasser Sidane** (SITD student, FST Settat) as part of the **IoT Safety Vehicle Sentinel** digital transformation project supervised by **Professor Karim Tahiry**.

## Mobile Ecosystem

The mobile application is the operational interface of the sentinel platform:

- Continuously listens to cloud-side IoT accident events.
- Displays crash context and severity to support fast decision-making.
- Exposes emergency-ready actions (direct call/linking flows).
- Targets rapid field usage through Expo Go for fast iteration and testing.

## Technical Stack (React Native/Expo)

Core technologies used in this mobile build:

- React Native (cross-platform mobile UI)
- Expo (runtime, tooling, developer workflow)
- TypeScript (typed application logic)
- Expo Router (navigation architecture)
- Firebase JavaScript SDK (Realtime Database client integration)

Recommended local workflow:

```bash
npm install
cp .env.example .env
npx expo start
```

If your local network blocks LAN discovery:

```bash
npm run start:tunnel
```

## Real-time Firebase Integration

The application is connected to **Firebase Realtime Database** and is designed for low-latency event consumption.

Typical flow:

1. IoT backend publishes accident telemetry to Firebase.
2. Mobile client subscribes to live paths.
3. UI updates immediately with latest severity/incident state.
4. User can trigger emergency contact actions from the alert screen.

Expected environment variables:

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

## Academic Credits (FST Settat)

- **Student:** Yasser Sidane
- **Program:** SITD
- **Institution:** Faculte des Sciences et Techniques de Settat (FST Settat)
- **Project:** IoT Safety Vehicle Sentinel
- **Supervisor:** Professor Karim Tahiry

This repository represents the mobile implementation deliverable of the academic project.
