import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Quicksand_700Bold } from '@expo-google-fonts/quicksand';
import HomeScreen from './src/screens/HomeScreen';
import { BLUE } from './src/theme/tokens';
import styles from './src/screens/styles';

export default function App() {
  const [fontsLoaded] = useFonts({ QuicksandBold: Quicksand_700Bold });
  if (!fontsLoaded) return <View style={styles.fontLoading}><ActivityIndicator size="large" color={BLUE} /></View>;
  return <SafeAreaProvider><HomeScreen /></SafeAreaProvider>;
}
