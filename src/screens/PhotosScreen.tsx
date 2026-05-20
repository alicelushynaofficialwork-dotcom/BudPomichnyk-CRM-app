import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Image, StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { OptionChips } from '../components/OptionChips';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { RootStackParamList } from '../navigation/types';
import { PhotoCategory } from '../types';
import { photoCategories } from '../utils/options';
import { theme } from '../utils/theme';
import { useState } from 'react';

export function PhotosScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { photos, objects, portfolio } = useData();
  const [category, setCategory] = useState<PhotoCategory>('До');
  const filtered = photos.filter((photo) => photo.category === category);

  return (
    <Screen>
      <AppText variant="title">Фото</AppText>
      <AppText variant="muted">Папки по кожному об’єкту: до, процес, після, дефекти, матеріали та чеки.</AppText>
      <OptionChips value={category} options={photoCategories} onChange={setCategory} />

      <View style={styles.grid}>
        {filtered.map((photo) => {
          const object = objects.find((item) => item.id === photo.objectId);
          return (
            <Card key={photo.id} style={styles.tile} onPress={() => object && navigation.navigate('ObjectDetail', { objectId: object.id })}>
              {photo.uri.startsWith('sample') ? (
                <View style={styles.placeholder}>
                  <AppText style={styles.icon}>▧</AppText>
                </View>
              ) : (
                <Image source={{ uri: photo.uri }} style={styles.image} />
              )}
              <AppText variant="small" numberOfLines={2}>{photo.caption}</AppText>
              <AppText variant="muted" numberOfLines={1}>{object?.title ?? 'Об’єкт'}</AppText>
            </Card>
          );
        })}
      </View>

      <AppText variant="section">Портфоліо</AppText>
      {portfolio.map((item) => (
        <Card key={item.id}>
          <AppText variant="subtitle">{item.title}</AppText>
          <AppText variant="muted">{item.district} · {item.duration}</AppText>
          <AppText variant="small">{item.description}</AppText>
          <Button title="Подзвонити майстру" icon="call" variant="success" onPress={() => {}} />
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  tile: {
    gap: 6,
    width: '48%'
  },
  placeholder: {
    alignItems: 'center',
    aspectRatio: 1.2,
    backgroundColor: theme.colors.surface2,
    borderRadius: 8,
    justifyContent: 'center'
  },
  icon: {
    color: theme.colors.dim,
    fontSize: 34
  },
  image: {
    aspectRatio: 1.2,
    borderRadius: 8,
    width: '100%'
  }
});
