import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, StyleSheet, View } from 'react-native';
import { useState } from 'react';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Field } from '../components/Field';
import { OptionChips } from '../components/OptionChips';
import { ProgressBar } from '../components/ProgressBar';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { PhotoCategory } from '../types';
import { objectBalance, objectProfit, paymentProgress } from '../utils/calculations';
import { photoCategories } from '../utils/options';
import { money, theme } from '../utils/theme';

export function ObjectDetailScreen({ route }: NativeStackScreenProps<RootStackParamList, 'ObjectDetail'>) {
  const { objects, photos, addPhoto, createPortfolio } = useData();
  const object = objects.find((item) => item.id === route.params.objectId);
  const [category, setCategory] = useState<PhotoCategory>('До');
  const [caption, setCaption] = useState('');

  if (!object) {
    return (
      <Screen>
        <AppText>Об’єкт не знайдено</AppText>
      </Screen>
    );
  }

  const objectPhotos = photos.filter((photo) => photo.objectId === object.id);
  const selectedPhotos = objectPhotos.filter((photo) => photo.category === category);

  const pickPhoto = async (camera = false) => {
    const result = camera
      ? await ImagePicker.launchCameraAsync({ quality: 0.8 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.8, mediaTypes: ImagePicker.MediaTypeOptions.Images });

    if (!result.canceled) {
      addPhoto({ objectId: object.id, uri: result.assets[0].uri, category, caption: caption || category });
      setCaption('');
    }
  };

  return (
    <Screen>
      <View style={styles.topLine}>
        <View style={styles.flex}>
          <AppText variant="title">{object.title}</AppText>
          <AppText variant="muted">{object.address}</AppText>
        </View>
        <Badge label={object.status} />
      </View>

      <Card>
        <AppText variant="subtitle">{object.clientName}</AppText>
        <AppText variant="muted">{object.clientPhone}</AppText>
        <AppText variant="muted">{object.type} · старт {object.startDate} · дедлайн {object.deadline}</AppText>
      </Card>

      <AppText variant="section">Оплата</AppText>
      <Card>
        <MoneyLine label="Сума замовлення" value={money(object.orderSum)} />
        <MoneyLine label="Передплата" value={money(object.prepayment)} green />
        <MoneyLine label="Залишок" value={money(objectBalance(object))} orange />
        <MoneyLine label="Витрати на матеріали" value={money(object.materialCosts)} red />
        <MoneyLine label="Прибуток" value={money(objectProfit(object))} green />
        <ProgressBar value={paymentProgress(object)} />
      </Card>

      <AppText variant="section">Фото об’єкта</AppText>
      <OptionChips value={category} options={photoCategories} onChange={setCategory} />
      <Field placeholder="Підпис до фото" value={caption} onChangeText={setCaption} />
      <View style={styles.actions}>
        <Button title="З телефона" icon="image" variant="secondary" onPress={() => pickPhoto(false)} style={styles.action} />
        <Button title="Камера" icon="camera" onPress={() => pickPhoto(true)} style={styles.action} />
      </View>
      <View style={styles.grid}>
        {selectedPhotos.map((photo) => (
          <View key={photo.id} style={styles.photoCard}>
            {photo.uri.startsWith('sample') ? (
              <View style={styles.placeholder}>
                <AppText style={styles.placeholderIcon}>▧</AppText>
              </View>
            ) : (
              <Image source={{ uri: photo.uri }} style={styles.photo} />
            )}
            <AppText variant="muted" numberOfLines={2}>{photo.caption}</AppText>
          </View>
        ))}
      </View>

      <AppText variant="section">Портфоліо</AppText>
      <Card>
        <AppText variant="subtitle">Створити портфоліо з об’єкта</AppText>
        <AppText variant="muted">Назва, фото до/після, опис, район і строк збережуться локально в застосунку.</AppText>
        <Button
          title="Створити портфоліо"
          icon="albums"
          onPress={() =>
            createPortfolio({
              objectId: object.id,
              title: object.title,
              beforePhoto: objectPhotos.find((photo) => photo.category === 'До')?.uri,
              afterPhoto: objectPhotos.find((photo) => photo.category === 'Після')?.uri,
              description: object.doneWork || object.notes,
              district: object.address.split(',')[0] ?? object.address,
              duration: object.duration
            })
          }
        />
      </Card>

      <AppText variant="section">Що зроблено</AppText>
      <Card>
        <AppText variant="small">{object.doneWork}</AppText>
      </Card>

      <AppText variant="section">Нотатки</AppText>
      <Card>
        <AppText variant="small">{object.notes}</AppText>
      </Card>
    </Screen>
  );
}

function MoneyLine({ label, value, green, orange, red }: { label: string; value: string; green?: boolean; orange?: boolean; red?: boolean }) {
  const color = green ? '#4ADE80' : orange ? theme.colors.accent2 : red ? theme.colors.red : theme.colors.text;
  return (
    <View style={styles.moneyLine}>
      <AppText variant="muted">{label}</AppText>
      <AppText style={[styles.moneyValue, { color }]}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  topLine: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between'
  },
  flex: {
    flex: 1,
    gap: 4
  },
  moneyLine: {
    borderBottomColor: theme.colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10
  },
  moneyValue: {
    fontSize: 14,
    fontWeight: '900'
  },
  actions: {
    flexDirection: 'row',
    gap: 8
  },
  action: {
    flex: 1
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  photoCard: {
    gap: 6,
    width: '31%'
  },
  photo: {
    aspectRatio: 1,
    borderRadius: 8,
    width: '100%'
  },
  placeholder: {
    alignItems: 'center',
    aspectRatio: 1,
    backgroundColor: theme.colors.surface2,
    borderRadius: 8,
    justifyContent: 'center'
  },
  placeholderIcon: {
    color: theme.colors.dim,
    fontSize: 30
  }
});
