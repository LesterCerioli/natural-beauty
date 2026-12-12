import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { I18nProvider } from './src/context/I18nProvider';
import HomeScreen from './src/screens/HomeScreen';

const App = () => (
  <SafeAreaProvider style={styles.root}>
    <I18nProvider>
      <StatusBar style="light" />
      <HomeScreen />
    </I18nProvider>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default App;
