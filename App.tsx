import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, View } from 'react-native';
import { DataProvider } from './src/data/DataContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { theme } from './src/utils/theme';

export default function App() {
  const content = (
    <NavigationContainer
      theme={{
        dark: true,
        colors: {
          primary: theme.colors.accent,
          background: theme.colors.bg,
          card: theme.colors.surface,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.accent
        },
        fonts: {
          regular: { fontFamily: 'System', fontWeight: '400' },
          medium: { fontFamily: 'System', fontWeight: '500' },
          bold: { fontFamily: 'System', fontWeight: '700' },
          heavy: { fontFamily: 'System', fontWeight: '800' }
        }
      }}
    >
      <StatusBar style="light" />
      <AppNavigator />
    </NavigationContainer>
  );

  return (
    <DataProvider>
      {Platform.OS === 'web' ? <View style={styles.webShell}>{content}</View> : content}
    </DataProvider>
  );
}

const styles = StyleSheet.create({
  webShell: {
    alignSelf: 'center',
    backgroundColor: theme.colors.bg,
    height: '100%',
    maxWidth: 430,
    minHeight: '100%',
    width: '100%'
  }
});
