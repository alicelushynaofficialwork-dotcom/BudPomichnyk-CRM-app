import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert } from 'react-native';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { OptionChips } from '../components/OptionChips';
import { Screen } from '../components/Screen';
import { AppText } from '../components/AppText';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { ClientSource, ClientStatus } from '../types';
import { clientSources, clientStatuses } from '../utils/options';

export function AddClientScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'AddClient'>) {
  const { addClient } = useData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [source, setSource] = useState<ClientSource>('Рекомендація');
  const [status, setStatus] = useState<ClientStatus>('Новий');
  const [comment, setComment] = useState('');

  const save = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert('Потрібні ім’я і телефон', 'Так майстру буде зрозуміло, кому дзвонити.');
      return;
    }

    addClient({ name, phone, address, source, status, comment });
    navigation.goBack();
  };

  return (
    <Screen>
      <Field label="Ім’я клієнта" placeholder="Наприклад, Андрій Сидоренко" value={name} onChangeText={setName} />
      <Field label="Телефон" placeholder="+38 0..." keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <Field label="Адреса" placeholder="Місто, район, вулиця" value={address} onChangeText={setAddress} />
      <AppText variant="muted">Джерело клієнта</AppText>
      <OptionChips value={source} options={clientSources} onChange={setSource} />
      <AppText variant="muted">Статус клієнта</AppText>
      <OptionChips value={status} options={clientStatuses} onChange={setStatus} />
      <Field label="Коментар" placeholder="Що важливо не забути" multiline value={comment} onChangeText={setComment} />
      <Button title="Зберегти клієнта" icon="checkmark" onPress={save} />
    </Screen>
  );
}
