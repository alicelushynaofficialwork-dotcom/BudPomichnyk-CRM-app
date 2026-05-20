import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { theme } from '../utils/theme';

type IconName = keyof typeof Ionicons.glyphMap;

export function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  style
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'ghost';
  icon?: IconName;
  style?: ViewStyle;
}) {
  const color = variant === 'primary' ? theme.colors.bg : variant === 'success' ? '#4ADE80' : theme.colors.text;

  return (
    <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={[styles.btn, styles[variant], style]}>
      {icon ? <Ionicons name={icon} color={color} size={18} /> : null}
      <Text style={[styles.text, { color }]} numberOfLines={1}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    alignItems: 'center',
    borderRadius: theme.radius.md,
    flexDirection: 'row',
    gap: 7,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: theme.spacing.md
  },
  primary: {
    backgroundColor: theme.colors.accent
  },
  secondary: {
    backgroundColor: theme.colors.surface2,
    borderColor: theme.colors.border,
    borderWidth: 1
  },
  success: {
    backgroundColor: theme.colors.greenSoft,
    borderColor: '#145229',
    borderWidth: 1
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.border,
    borderWidth: 1
  },
  text: {
    fontSize: 14,
    fontWeight: '800'
  }
});
