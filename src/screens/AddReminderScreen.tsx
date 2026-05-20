import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { OptionChips } from '../components/OptionChips';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { ReminderType } from '../types';
import { reminderTypes } from '../utils/options';

export function AddReminderScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'AddReminder'>) {
  const { clients, objects, addReminder } = useData();
  const [title, setTitle] = useState<ReminderType>('Передзвонити клієнту');
  const [date, setDate] = useState('2026-05-21');
  const [time, setTime] = useState('09:00');
  const [clientId, setClientId] = useState(clients[0]?.id ?? '');
  const [objectId, setObjectId] = useState(objects[0]?.id ?? '');
  const client = clients.find((item) => item.id === clientId);
  const object = objects.find((item) => item.id === objectId);

  const save = () => {
    addReminder({
      title,
      date,
      time,
      clientId: client?.id,
      clientName: client?.name,
      objectId: object?.id,
      objectTitle: object?.title,
      status: 'Активно'
    });
    navigation.goBack();
  };

  return (
    <Screen>
      <AppText variant="muted">Що зробити</AppText>
      <OptionChips value={title} options={reminderTypes} onChange={setTitle} />
      <Field label="Дата" value={date} onChangeText={setDate} />
      <Field label="Час" value={time} onChangeText={setTime} />
      <AppText variant="muted">Пов’язаний клієнт</AppText>
      <OptionChips
        value={clientId}
        options={clients.map((item) => item.id)}
        onChange={setClientId}
        getLabel={(id) => clients.find((item) => item.id === id)?.name ?? id}
      />
      <AppText variant="small">{client?.name ?? 'Без клієнта'}</AppText>
      <AppText variant="muted">Пов’язаний об’єкт</AppText>
      <OptionChips
        value={objectId}
        options={objects.map((item) => item.id)}
        onChange={setObjectId}
        getLabel={(id) => objects.find((item) => item.id === id)?.title ?? id}
      />
      <AppText variant="small">{object?.title ?? 'Без об’єкта'}</AppText>
      <Button title="Зберегти нагадування" icon="checkmark" onPress={save} />
    </Screen>
  );
}
