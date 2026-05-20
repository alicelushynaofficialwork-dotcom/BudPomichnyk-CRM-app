import { StyleSheet, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { theme } from '../utils/theme';

const sections = [
  {
    title: 'Що це за застосунок',
    text: 'БудПомічник — це проста CRM для будівельних майстрів і невеликих бригад. Вона збирає в одному місці клієнтів, об’єкти, фото, задачі, оплати й домовленості.'
  },
  {
    title: 'Для кого',
    text: 'Для бригад 1–10 людей, майстрів з ремонту квартир, ванних і кухонь, електриків, сантехніків, віконників, дверників, покрівельників і фасадників.'
  },
  {
    title: 'Які проблеми вирішує',
    text: 'Не губляться телефони, адреси, фото об’єктів, ціни, передплати, дедлайни й важливі деталі з переписок. Усе прив’язано до клієнта або конкретного об’єкта.'
  },
  {
    title: 'Як допомагає в роботі',
    text: 'Майстер бачить активні об’єкти, найближчі нагадування, статуси робіт, суми замовлень, передплати, залишки до оплати, витрати й прибуток.'
  },
  {
    title: 'Фото й портфоліо',
    text: 'Фото можна зберігати по папках: До, Процес, Після, Дефекти, Матеріали, Чеки / документи. З об’єкта можна зробити портфоліо до/після для клієнтів.'
  },
  {
    title: 'Профіль майстра',
    text: 'Профіль можна показувати клієнтам: там видно об’єкти майстра, фото робіт, що було зроблено, строк виконання, контакти й відгуки.'
  },
  {
    title: 'Головна цінність',
    text: 'БудПомічник — не складна CRM, а робочий інструмент у телефоні, який допомагає тримати порядок у клієнтах, роботах, фото, задачах і грошах.'
  }
];

export function AppDescriptionScreen() {
  return (
    <Screen>
      <Card style={styles.hero}>
        <AppText variant="title">Для чого БудПомічник</AppText>
        <AppText variant="subtitle">Клієнти, об’єкти, фото робіт, нагадування й оплати — в одному телефоні.</AppText>
        <AppText variant="muted">Опис із документа BudPomічник App Description</AppText>
      </Card>

      {sections.map((section) => (
        <Card key={section.title}>
          <View style={styles.sectionHeader}>
            <View style={styles.marker} />
            <AppText variant="subtitle">{section.title}</AppText>
          </View>
          <AppText variant="small" style={styles.text}>
            {section.text}
          </AppText>
        </Card>
      ))}

      <Card style={styles.quote}>
        <AppText variant="subtitle">“БудПомічник — застосунок для будівельників, який допомагає не втрачати клієнтів, фото об’єктів, нагадування і гроші.”</AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#1B1715',
    gap: 10
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8
  },
  marker: {
    backgroundColor: theme.colors.accent,
    borderRadius: 5,
    height: 10,
    width: 10
  },
  text: {
    lineHeight: 20
  },
  quote: {
    backgroundColor: theme.colors.surface2,
    borderColor: theme.colors.accent
  }
});
