import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { OptionChips } from '../components/OptionChips';
import { ProgressBar } from '../components/ProgressBar';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { ObjectStatus } from '../types';
import { paymentProgress } from '../utils/calculations';
import { objectStatuses } from '../utils/options';
import { money } from '../utils/theme';
import { useState } from 'react';

type Filter = 'Усі' | ObjectStatus;
const filters: Filter[] = ['Усі', ...objectStatuses];

export function ObjectsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { objects } = useData();
  const [filter, setFilter] = useState<Filter>('Усі');
  const filtered = filter === 'Усі' ? objects : objects.filter((object) => object.status === filter);

  return (
    <Screen>
      <View style={styles.top}>
        <View>
          <AppText variant="title">Об’єкти</AppText>
          <AppText variant="muted">{objects.length} об’єктів</AppText>
        </View>
        <Button title="Додати" icon="add" onPress={() => navigation.navigate('AddObject')} />
      </View>
      <OptionChips value={filter} options={filters} onChange={setFilter} />

      {filtered.map((object) => (
        <Card key={object.id} onPress={() => navigation.navigate('ObjectDetail', { objectId: object.id })}>
          <View style={styles.topLine}>
            <View style={styles.flex}>
              <AppText variant="subtitle">{object.title}</AppText>
              <AppText variant="muted">{object.address}</AppText>
            </View>
            <Badge label={object.status} />
          </View>
          <AppText variant="muted">{object.clientName} · {object.type} · до {object.deadline}</AppText>
          <View style={styles.payLine}>
            <AppText variant="muted">{money(object.prepayment)} / {money(object.orderSum)}</AppText>
            <AppText variant="small">{paymentProgress(object)}%</AppText>
          </View>
          <ProgressBar value={paymentProgress(object)} />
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
  topLine: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between'
  },
  flex: {
    flex: 1,
    gap: 3
  },
  payLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  }
});
