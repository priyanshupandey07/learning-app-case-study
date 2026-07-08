import React from 'react';
import { StatusBar } from 'expo-status-bar';

import { AppNavigator } from './src/navigation/AppNavigator';
import { ProgressProvider } from './src/context/ProgressContext';

export default function App() {
  return (
    <ProgressProvider>
      <AppNavigator />
      <StatusBar style="dark" />
    </ProgressProvider>
  );
}
