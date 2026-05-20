import { StyleSheet, Text } from 'react-native';
import { statusColors, theme } from '../utils/theme';

export function Badge({ label }: { label: string }) {
  const colors = statusColors[label] ?? { bg: theme.colors.surface2, fg: theme.colors.subtext };

  return <Text style={[styles.badge, { backgroundColor: colors.bg, color: colors.fg }]}>{label}</Text>;
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 16,
    fontSize: 11,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 4
  }
});
