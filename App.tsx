import React, { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import BootScreen from './src/screens/BootScreen';
import HomeScreen from './src/screens/HomeScreen';
import { PhoneProvider } from './src/state/PhoneContext';

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PhoneProvider>
        <StatusBar style="light" />
        {booted ? <HomeScreen /> : <BootScreen onDone={() => setBooted(true)} />}
      </PhoneProvider>
    </GestureHandlerRootView>
  );
}