import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Field } from '../components/Field';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { theme } from '../utils/theme';
import { useState } from 'react';

export function ClientsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { clients } = useData();
  const [query, setQuery] = useState('');
  const filtered = clients.filter((client) => client.name.toLowerCase().includes(query.toLowerCase()) || client.phone.includes(query));

  return (
    <Screen>
      <View style={styles.top}>
        <View>
          <AppText variant="title">Клієнти</AppText>
          <AppText variant="muted">{clients.length} клієнтів</AppText>
        </View>
        <Button title="Додати" icon="add" onPress={() => navigation.navigate('AddClient')} />
      </View>

      <Field placeholder="Пошук клієнта..." value={query} onChangeText={setQuery} />

      {filtered.map((client) => (
        <Card key={client.id} onPress={() => navigation.navigate('ClientDetail', { clientId: client.id })}>
          <View style={styles.clientRow}>
            <View style={styles.avatar}>
              <AppText style={styles.avatarText}>{client.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</AppText>
            </View>
            <View style={styles.flex}>
              <AppText variant="subtitle">{client.name}</AppText>
              <AppText variant="muted">{client.phone}</AppText>
              <AppText variant="muted">{client.source} · {client.address}</AppText>
            </View>
            <Badge label={client.status} />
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
  clientRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#3D2B0A',
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44
  },
  avatarText: {
    color: theme.colors.accent2,
    fontSize: 13,
    fontWeight: '900'
  },
  flex: {
    flex: 1,
    gap: 2
  }
});
