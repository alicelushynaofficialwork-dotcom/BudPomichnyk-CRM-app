import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert } from 'react-native';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { OptionChips } from '../components/OptionChips';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { ObjectStatus, ObjectType, PaymentStatus } from '../types';
import { objectStatuses, objectTypes } from '../utils/options';

export function AddObjectScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'AddObject'>) {
  const { clients, addObject } = useData();
  const [title, setTitle] = useState('');
  const [clientId, setClientId] = useState(clients[0]?.id ?? '');
  const [address, setAddress] = useState('');
  const [type, setType] = useState<ObjectType>('Ремонт квартири');
  const [status, setStatus] = useState<ObjectStatus>('Нова заявка');
  const [startDate, setStartDate] = useState('2026-05-21');
  const [deadline, setDeadline] = useState('2026-06-01');
  const [orderSum, setOrderSum] = useState('');
  const [prepayment, setPrepayment] = useState('');
  const [materialCosts, setMaterialCosts] = useState('');
  const [notes, setNotes] = useState('');
  const client = clients.find((item) => item.id === clientId);

  const save = () => {
    if (!title.trim() || !client) {
      Alert.alert('Потрібні назва і клієнт', 'Створіть клієнта або виберіть наявного.');
      return;
    }

    const order = Number(orderSum) || 0;
    const paid = Number(prepayment) || 0;
    const paymentStatus: PaymentStatus = paid <= 0 ? 'Не оплачено' : paid >= order ? 'Оплачено' : 'Частково';

    addObject({
      title,
      clientId: client.id,
      clientName: client.name,
      clientPhone: client.phone,
      address: address || client.address,
      type,
      status,
      startDate,
      deadline,
      notes,
      doneWork: notes || 'Роботи ще не описані.',
      duration: `${startDate} - ${deadline}`,
      publicVisible: true,
      orderSum: order,
      prepayment: paid,
      materialCosts: Number(materialCosts) || 0,
      paymentStatus
    });
    navigation.goBack();
  };

  return (
    <Screen>
      <Field label="Назва об’єкта" placeholder="Ремонт ванної Позняки" value={title} onChangeText={setTitle} />
      <AppText variant="muted">Клієнт</AppText>
      <OptionChips
        value={clientId}
        options={clients.map((item) => item.id)}
        onChange={setClientId}
        getLabel={(id) => clients.find((item) => item.id === id)?.name ?? id}
      />
      <AppText variant="small">{client?.name ?? 'Немає клієнтів'} · {client?.phone ?? ''}</AppText>
      <Field label="Адреса об’єкта" placeholder="Можна залишити адресу клієнта" value={address} onChangeText={setAddress} />
      <AppText variant="muted">Тип роботи</AppText>
      <OptionChips value={type} options={objectTypes} onChange={setType} />
      <AppText variant="muted">Статус об’єкта</AppText>
      <OptionChips value={status} options={objectStatuses} onChange={setStatus} />
      <Field label="Дата початку" value={startDate} onChangeText={setStartDate} />
      <Field label="Дедлайн" value={deadline} onChangeText={setDeadline} />
      <Field label="Сума замовлення" keyboardType="numeric" value={orderSum} onChangeText={setOrderSum} />
      <Field label="Передплата" keyboardType="numeric" value={prepayment} onChangeText={setPrepayment} />
      <Field label="Витрати на матеріали" keyboardType="numeric" value={materialCosts} onChangeText={setMaterialCosts} />
      <Field label="Що зроблено / нотатки" multiline value={notes} onChangeText={setNotes} />
      <Button title="Зберегти об’єкт" icon="checkmark" onPress={save} />
    </Screen>
  );
}
