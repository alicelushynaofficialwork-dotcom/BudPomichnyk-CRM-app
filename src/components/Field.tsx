import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { AppText } from './AppText';
import { theme } from '../utils/theme';

export function Field({ label, ...props }: TextInputProps & { label?: string }) {
  return (
    <View style={styles.wrap}>
      {label ? <AppText variant="muted">{label}</AppText> : null}
      <TextInput
        placeholderTextColor={theme.colors.dim}
        {...props}
        style={[styles.input, props.multiline && styles.multiline, props.style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6
  },
  input: {
    backgroundColor: theme.colors.surface2,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    color: theme.colors.text,
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: theme.spacing.md
  },
  multiline: {
    minHeight: 86,
    paddingTop: theme.spacing.md,
    textAlignVertical: 'top'
  }
});
