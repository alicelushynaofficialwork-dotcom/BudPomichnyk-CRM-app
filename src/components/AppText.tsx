import { ReactNode } from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { theme } from '../utils/theme';

type Variant = 'title' | 'subtitle' | 'body' | 'muted' | 'section' | 'small';

export function AppText({
  children,
  variant = 'body',
  style,
  ...props
}: TextProps & { children: ReactNode; variant?: Variant }) {
  return (
    <Text {...props} style={[styles.base, styles[variant], style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: theme.colors.text,
    letterSpacing: 0
  },
  title: {
    fontSize: 24,
    fontWeight: '800'
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '700'
  },
  body: {
    fontSize: 14,
    fontWeight: '500'
  },
  muted: {
    color: theme.colors.dim,
    fontSize: 12,
    fontWeight: '500'
  },
  section: {
    color: theme.colors.dim,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase'
  },
  small: {
    color: theme.colors.subtext,
    fontSize: 12,
    fontWeight: '600'
  }
});
