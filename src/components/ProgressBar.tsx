import { StyleSheet, View } from 'react-native';
import { theme } from '../utils/theme';

export function ProgressBar({ value }: { value: number }) {
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.max(2, Math.min(100, value))}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    height: 5,
    overflow: 'hidden'
  },
  fill: {
    backgroundColor: theme.colors.accent2,
    borderRadius: 4,
    height: 5
  }
});
