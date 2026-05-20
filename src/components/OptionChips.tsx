import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { theme } from '../utils/theme';

export function OptionChips<T extends string>({
  value,
  options,
  onChange,
  getLabel
}: {
  value: T;
  options: T[];
  onChange: (value: T) => void;
  getLabel?: (value: T) => string;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {options.map((option) => {
        const active = option === value;
        return (
          <TouchableOpacity
            key={option}
            activeOpacity={0.8}
            onPress={() => onChange(option)}
            style={[styles.chip, active && styles.activeChip]}
          >
            <Text style={[styles.text, active && styles.activeText]}>{getLabel ? getLabel(option) : option}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingRight: 8
  },
  chip: {
    backgroundColor: theme.colors.surface2,
    borderColor: theme.colors.border,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 7
  },
  activeChip: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accent
  },
  text: {
    color: theme.colors.subtext,
    fontSize: 12,
    fontWeight: '700'
  },
  activeText: {
    color: theme.colors.bg
  }
});
