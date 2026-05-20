import { Linking, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';

export function ClientDetailScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'ClientDetail'>) {
  const { clients, objects } = useData();
  const client = clients.find((item) => item.id === route.params.clientId);

  if (!client) {
    return (
      <Screen>
        <AppText>Клієнта не знайдено</AppText>
      </Screen>
    );
  }

  const clientObjects = objects.filter((object) => object.clientId === client.id);
  const messageUrl = `tg://resolve?phone=${client.phone.replace(/\D/g, '')}`;

  return (
    <Screen>
      <View style={styles.center}>
        <View style={styles.avatar}>
          <AppText style={styles.avatarText}>{client.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</AppText>
        </View>
        <AppText variant="title" style={styles.name}>{client.name}</AppText>
        <Badge label={client.status} />
      </View>

      <View style={styles.actions}>
        <Button title="Подзвонити" icon="call" variant="success" onPress={() => Linking.openURL(`tel:${client.phone}`)} style={styles.action} />
        <Button title="Написати" icon="paper-plane" variant="secondary" onPress={() => Linking.openURL(messageUrl)} style={styles.action} />
      </View>

      <Card>
        <Info label="Телефон" value={client.phone} />
        <Info label="Адреса" value={client.address} />
        <Info label="Джерело" value={client.source} />
        <Info label="Коментар" value={client.comment || 'Немає коментаря'} />
      </Card>

      <AppText variant="section">Об’єкти клієнта</AppText>
      {clientObjects.map((object) => (
        <Card key={object.id} onPress={() => navigation.navigate('ObjectDetail', { objectId: object.id })}>
          <View style={styles.row}>
            <View style={styles.flex}>
              <AppText variant="subtitle">{object.title}</AppText>
              <AppText variant="muted">{object.address}</AppText>
            </View>
            <Badge label={object.status} />
          </View>
        </Card>
      ))}
    </Screen>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.info}>
      <AppText variant="muted">{label}</AppText>
      <AppText style={styles.infoValue}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    gap: 8
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#3D2B0A',
    borderRadius: 36,
    height: 72,
    justifyContent: 'center',
    width: 72
  },
  avatarText: {
    color: '#F59E0B',
    fontSize: 22,
    fontWeight: '900'
  },
  name: {
    textAlign: 'center'
  },
  actions: {
    flexDirection: 'row',
    gap: 8
  },
  action: {
    flex: 1
  },
  info: {
    borderBottomColor: '#252528',
    borderBottomWidth: 1,
    gap: 4,
    paddingVertical: 10
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700'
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
