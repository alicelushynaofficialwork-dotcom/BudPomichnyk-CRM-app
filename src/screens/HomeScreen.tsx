import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Image, StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { objectBalance, paymentProgress, totals } from '../utils/calculations';
import { money, theme } from '../utils/theme';

const logo = require('../../docs/budpomichnyk_logo.png');

export function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { clients, objects, reminders } = useData();
  const summary = totals(objects);
  const waitingCalls = clients.filter((client) => client.status === 'Чекає дзвінка').length;
  const activeReminders = reminders.filter((reminder) => reminder.status === 'Активно').slice(0, 3);

  return (
    <Screen>
      <View style={styles.logoCard}>
        <Image source={logo} style={styles.logo} resizeMode="cover" />
      </View>

      <Card style={styles.hero}>
        <AppText variant="subtitle">Клієнти, об’єкти, фото робіт, нагадування й оплати — в одному телефоні.</AppText>
        <Button
          title="Профіль майстра для клієнтів"
          icon="person-circle"
          variant="secondary"
          onPress={() => navigation.navigate('MasterProfile')}
        />
        <Button
          title="Для чого цей застосунок"
          icon="document-text"
          variant="secondary"
          onPress={() => navigation.navigate('AppDescription')}
        />
      </Card>

      <View style={styles.stats}>
        <Card style={styles.stat}>
          <AppText style={styles.statValue}>{summary.activeCount}</AppText>
          <AppText variant="muted">об’єктів у роботі</AppText>
        </Card>
        <Card style={styles.stat}>
          <AppText style={styles.statValue}>{waitingCalls}</AppText>
          <AppText variant="muted">чекають дзвінка</AppText>
        </Card>
        <Card style={styles.stat}>
          <AppText style={[styles.statValue, styles.moneyText]}>{money(summary.balance)}</AppText>
          <AppText variant="muted">залишок отримати</AppText>
        </Card>
      </View>

      <View style={styles.actions}>
        <Button title="Додати клієнта" icon="person-add" onPress={() => navigation.navigate('AddClient')} style={styles.action} />
        <Button
          title="Додати об’єкт"
          icon="business"
          variant="secondary"
          onPress={() => navigation.navigate('AddObject')}
          style={styles.action}
        />
      </View>

      <AppText variant="section">Активні об’єкти</AppText>
      {objects
        .filter((object) => object.status !== 'Завершено')
        .slice(0, 3)
        .map((object) => (
          <Card key={object.id} onPress={() => navigation.navigate('ObjectDetail', { objectId: object.id })}>
            <View style={styles.cardTop}>
              <View style={styles.flex}>
                <AppText variant="subtitle">{object.title}</AppText>
                <AppText variant="muted">{object.clientName}</AppText>
              </View>
              <Badge label={object.status} />
            </View>
            <View style={styles.moneyRow}>
              <AppText variant="muted">до {object.deadline.slice(5).replace('-', '.')}</AppText>
              <AppText variant="small">
                {money(object.prepayment)} / {money(object.orderSum)}
              </AppText>
            </View>
            <ProgressBar value={paymentProgress(object)} />
            <AppText variant="muted">Залишилось отримати: {money(objectBalance(object))}</AppText>
          </Card>
        ))}

      <AppText variant="section">Найближчі нагадування</AppText>
      {activeReminders.map((reminder) => (
        <Card key={reminder.id}>
          <View style={styles.cardTop}>
            <View style={styles.flex}>
              <AppText variant="body">{reminder.title}</AppText>
              <AppText variant="muted">
                {reminder.time} · {reminder.clientName ?? 'Без клієнта'} · {reminder.objectTitle ?? 'Без об’єкта'}
              </AppText>
            </View>
            <Badge label={reminder.status} />
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  logoCard: {
    backgroundColor: '#030303',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    height: 136,
    justifyContent: 'center',
    overflow: 'hidden',
    paddingHorizontal: 10
  },
  logo: {
    height: 136,
    width: '100%'
  },
  hero: {
    backgroundColor: '#1B1715'
  },
  stats: {
    flexDirection: 'row',
    gap: 8
  },
  stat: {
    flex: 1,
    gap: 4,
    minHeight: 92
  },
  statValue: {
    color: theme.colors.accent2,
    fontSize: 22,
    fontWeight: '900'
  },
  moneyText: {
    fontSize: 15
  },
  actions: {
    flexDirection: 'row',
    gap: 8
  },
  action: {
    flex: 1
  },
  cardTop: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between'
  },
  flex: {
    flex: 1,
    gap: 3
  },
  moneyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  }
});
