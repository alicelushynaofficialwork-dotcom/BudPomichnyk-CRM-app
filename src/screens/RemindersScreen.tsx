import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { theme } from '../utils/theme';

export function RemindersScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { reminders, completeReminder } = useData();
  const active = reminders.filter((reminder) => reminder.status === 'Активно');
  const done = reminders.filter((reminder) => reminder.status === 'Виконано');

  return (
    <Screen>
      <View style={styles.top}>
        <View>
          <AppText variant="title">Нагадування</AppText>
          <AppText variant="muted">{active.length} активних</AppText>
        </View>
        <Button title="Нове" icon="add" onPress={() => navigation.navigate('AddReminder')} />
      </View>

      <AppText variant="section">Активно</AppText>
      {active.map((reminder) => (
        <Card key={reminder.id}>
          <View style={styles.row}>
            <View style={styles.dot} />
            <View style={styles.flex}>
              <AppText variant="subtitle">{reminder.title}</AppText>
              <AppText variant="muted">{reminder.date} · {reminder.time}</AppText>
              <AppText variant="muted">{reminder.clientName ?? 'Без клієнта'} · {reminder.objectTitle ?? 'Без об’єкта'}</AppText>
            </View>
            <Badge label={reminder.status} />
          </View>
          <Button title="Готово" icon="checkmark" variant="secondary" onPress={() => completeReminder(reminder.id)} />
        </Card>
      ))}

      {done.length ? <AppText variant="section">Виконано</AppText> : null}
      {done.map((reminder) => (
        <Card key={reminder.id}>
          <View style={styles.row}>
            <View style={[styles.dot, styles.doneDot]} />
            <View style={styles.flex}>
              <AppText variant="body">{reminder.title}</AppText>
              <AppText variant="muted">{reminder.date} · {reminder.time}</AppText>
            </View>
            <Badge label={reminder.status} />
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  row: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 10
  },
  dot: {
    backgroundColor: theme.colors.accent2,
    borderRadius: 5,
    height: 10,
    marginTop: 5,
    width: 10
  },
  doneDot: {
    backgroundColor: '#4ADE80'
  },
  flex: {
    flex: 1,
    gap: 3
  }
});
