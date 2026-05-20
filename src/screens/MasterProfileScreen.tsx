import { Ionicons } from '@expo/vector-icons';
import { Linking, StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { useData } from '../data/DataContext';
import { theme } from '../utils/theme';

export function MasterProfileScreen() {
  const { masterProfile, objects, photos, reviews } = useData();
  const publicObjects = objects.filter((object) => object.publicVisible);
  const averageRating =
    reviews.length > 0 ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : '0.0';

  return (
    <Screen>
      <Card style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="construct" color={theme.colors.bg} size={34} />
        </View>
        <AppText variant="title" style={styles.centerText}>{masterProfile.name}</AppText>
        <AppText variant="subtitle" style={styles.centerText}>{masterProfile.role}</AppText>
        <AppText variant="muted" style={styles.centerText}>{masterProfile.city} · {masterProfile.experience}</AppText>
        <AppText variant="small" style={styles.about}>{masterProfile.about}</AppText>
        <View style={styles.contactRow}>
          <Button title="Подзвонити" icon="call" variant="success" onPress={() => Linking.openURL(`tel:${masterProfile.phone}`)} style={styles.contactButton} />
          <Button title="Telegram" icon="paper-plane" variant="secondary" onPress={() => Linking.openURL(`https://t.me/${masterProfile.telegram.replace('@', '')}`)} style={styles.contactButton} />
        </View>
      </Card>

      <View style={styles.stats}>
        <Card style={styles.stat}>
          <AppText style={styles.statValue}>{publicObjects.length}</AppText>
          <AppText variant="muted">об’єктів видно клієнтам</AppText>
        </Card>
        <Card style={styles.stat}>
          <AppText style={styles.statValue}>{averageRating}</AppText>
          <AppText variant="muted">середня оцінка</AppText>
        </Card>
      </View>

      <AppText variant="section">Об’єкти майстра</AppText>
      {publicObjects.map((object) => {
        const objectPhotos = photos.filter((photo) => photo.objectId === object.id);
        const before = objectPhotos.find((photo) => photo.category === 'До');
        const after = objectPhotos.find((photo) => photo.category === 'Після');
        const objectReviews = reviews.filter((review) => review.objectId === object.id);

        return (
          <Card key={object.id}>
            <View style={styles.objectTop}>
              <View style={styles.flex}>
                <AppText variant="subtitle">{object.title}</AppText>
                <AppText variant="muted">{object.address}</AppText>
              </View>
              <Badge label={object.status} />
            </View>

            <View style={styles.beforeAfter}>
              <PhotoBox title="До" caption={before?.caption ?? 'Фото до'} />
              <PhotoBox title="Після" caption={after?.caption ?? 'Фото після'} />
            </View>

            <InfoBlock title="Дані об’єкта" text={`${object.type} · ${object.address}`} />
            <InfoBlock title="Що було зроблено" text={object.doneWork} />
            <InfoBlock title="Строк роботи" text={object.duration} />

            <AppText variant="section">Фото по об’єкту</AppText>
            <View style={styles.categoryRow}>
              {(['До', 'Процес', 'Після', 'Дефекти'] as const).map((category) => (
                <View key={category} style={styles.categoryPill}>
                  <AppText style={styles.categoryText}>{category}</AppText>
                  <AppText variant="muted">{objectPhotos.filter((photo) => photo.category === category).length}</AppText>
                </View>
              ))}
            </View>

            {objectReviews.map((review) => (
              <View key={review.id} style={styles.review}>
                <AppText variant="body">{'★'.repeat(review.rating)} {review.clientName}</AppText>
                <AppText variant="muted">{review.text}</AppText>
              </View>
            ))}
          </Card>
        );
      })}

      <AppText variant="section">Відгуки</AppText>
      {reviews.map((review) => (
        <Card key={review.id}>
          <AppText variant="subtitle">{'★'.repeat(review.rating)} {review.clientName}</AppText>
          <AppText variant="muted">{review.date}</AppText>
          <AppText variant="small">{review.text}</AppText>
        </Card>
      ))}
    </Screen>
  );
}

function PhotoBox({ title, caption }: { title: string; caption: string }) {
  return (
    <View style={styles.photoBox}>
      <View style={styles.photoPlaceholder}>
        <Ionicons name="image" color={theme.colors.dim} size={28} />
      </View>
      <AppText variant="body">{title}</AppText>
      <AppText variant="muted" numberOfLines={2}>{caption}</AppText>
    </View>
  );
}

function InfoBlock({ title, text }: { title: string; text: string }) {
  return (
    <View style={styles.infoBlock}>
      <AppText variant="muted">{title}</AppText>
      <AppText variant="small">{text}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
    gap: 10
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: theme.colors.accent2,
    borderRadius: 38,
    height: 76,
    justifyContent: 'center',
    width: 76
  },
  centerText: {
    textAlign: 'center'
  },
  about: {
    lineHeight: 19,
    textAlign: 'center'
  },
  contactRow: {
    flexDirection: 'row',
    gap: 8,
    width: '100%'
  },
  contactButton: {
    flex: 1
  },
  stats: {
    flexDirection: 'row',
    gap: 8
  },
  stat: {
    flex: 1,
    gap: 4
  },
  statValue: {
    color: theme.colors.accent2,
    fontSize: 24,
    fontWeight: '900'
  },
  objectTop: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between'
  },
  flex: {
    flex: 1,
    gap: 4
  },
  beforeAfter: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12
  },
  photoBox: {
    flex: 1,
    gap: 6
  },
  photoPlaceholder: {
    alignItems: 'center',
    aspectRatio: 1.25,
    backgroundColor: theme.colors.surface2,
    borderColor: theme.colors.border,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center'
  },
  infoBlock: {
    borderTopColor: theme.colors.border,
    borderTopWidth: 1,
    gap: 4,
    marginTop: 10,
    paddingTop: 10
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8
  },
  categoryPill: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface2,
    borderColor: theme.colors.border,
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 72,
    padding: 8
  },
  categoryText: {
    color: theme.colors.text,
    fontSize: 12,
    fontWeight: '800'
  },
  review: {
    backgroundColor: theme.colors.surface2,
    borderRadius: 8,
    gap: 4,
    marginTop: 10,
    padding: 10
  }
});
