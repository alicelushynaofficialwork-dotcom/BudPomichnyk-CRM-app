import { StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { objectBalance, paymentProgress, totals } from '../utils/calculations';
import { money, theme } from '../utils/theme';

export function MoneyScreen() {
  const { objects } = useData();
  const summary = totals(objects);

  return (
    <Screen>
      <AppText variant="title">Гроші</AppText>
      <View style={styles.stats}>
        <Card style={styles.stat}>
          <AppText variant="muted">Залишок до отримання</AppText>
          <AppText style={styles.bigOrange}>{money(summary.balance)}</AppText>
        </Card>
        <Card style={styles.stat}>
          <AppText variant="muted">Активні замовлення</AppText>
          <AppText style={styles.big}>{money(summary.activeOrders)}</AppText>
        </Card>
      </View>
      <Card>
        <AppText variant="muted">Витрати по об’єктах</AppText>
        <AppText style={styles.bigRed}>{money(summary.costs)}</AppText>
      </Card>

      <AppText variant="section">Об’єкти й оплати</AppText>
      {objects.map((object) => (
        <Card key={object.id}>
          <View style={styles.row}>
            <View style={styles.flex}>
              <AppText variant="subtitle">{object.title}</AppText>
              <AppText variant="muted">Сума: {money(object.orderSum)} · передплата: {money(object.prepayment)}</AppText>
              <AppText variant="muted">Залишок: {money(objectBalance(object))} · витрати: {money(object.materialCosts)}</AppText>
            </View>
            <Badge label={object.paymentStatus} />
          </View>
          <ProgressBar value={paymentProgress(object)} />
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  stats: {
    flexDirection: 'row',
    gap: 8
  },
  stat: {
    flex: 1,
    gap: 4
  },
  big: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '900'
  },
  bigOrange: {
    color: theme.colors.accent2,
    fontSize: 20,
    fontWeight: '900'
  },
  bigRed: {
    color: theme.colors.red,
    fontSize: 22,
    fontWeight: '900'
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between'
  },
  flex: {
    flex: 1,
    gap: 3
  }
});
