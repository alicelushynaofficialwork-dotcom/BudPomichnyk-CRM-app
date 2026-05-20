import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { ClientsScreen } from '../screens/ClientsScreen';
import { ObjectsScreen } from '../screens/ObjectsScreen';
import { PhotosScreen } from '../screens/PhotosScreen';
import { RemindersScreen } from '../screens/RemindersScreen';
import { MoneyScreen } from '../screens/MoneyScreen';
import { MasterProfileScreen } from '../screens/MasterProfileScreen';
import { AppDescriptionScreen } from '../screens/AppDescriptionScreen';
import { ClientDetailScreen } from '../screens/ClientDetailScreen';
import { ObjectDetailScreen } from '../screens/ObjectDetailScreen';
import { AddClientScreen } from '../screens/AddClientScreen';
import { AddObjectScreen } from '../screens/AddObjectScreen';
import { AddReminderScreen } from '../screens/AddReminderScreen';
import { RootStackParamList, TabParamList } from './types';
import { theme } from '../utils/theme';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const icons: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
  Головна: 'home',
  Клієнти: 'people',
  'Об’єкти': 'business',
  Фото: 'camera',
  Нагадування: 'notifications',
  Гроші: 'wallet'
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.accent2,
        tabBarInactiveTintColor: theme.colors.dim,
        tabBarStyle: {
          backgroundColor: theme.colors.bg,
          borderTopColor: theme.colors.border,
          height: 70,
          paddingBottom: 8,
          paddingTop: 8
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700'
        },
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} color={color} size={size} />
      })}
    >
      <Tab.Screen name="Головна" component={HomeScreen} />
      <Tab.Screen name="Клієнти" component={ClientsScreen} />
      <Tab.Screen name="Об’єкти" component={ObjectsScreen} />
      <Tab.Screen name="Фото" component={PhotosScreen} />
      <Tab.Screen name="Нагадування" component={RemindersScreen} />
      <Tab.Screen name="Гроші" component={MoneyScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.bg },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: '800' },
        contentStyle: { backgroundColor: theme.colors.bg }
      }}
    >
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="ClientDetail" component={ClientDetailScreen} options={{ title: 'Картка клієнта' }} />
      <Stack.Screen name="ObjectDetail" component={ObjectDetailScreen} options={{ title: 'Об’єкт' }} />
      <Stack.Screen name="AddClient" component={AddClientScreen} options={{ title: 'Додати клієнта' }} />
      <Stack.Screen name="AddObject" component={AddObjectScreen} options={{ title: 'Додати об’єкт' }} />
      <Stack.Screen name="AddReminder" component={AddReminderScreen} options={{ title: 'Нове нагадування' }} />
      <Stack.Screen name="MasterProfile" component={MasterProfileScreen} options={{ title: 'Профіль майстра' }} />
      <Stack.Screen name="AppDescription" component={AppDescriptionScreen} options={{ title: 'Про застосунок' }} />
    </Stack.Navigator>
  );
}
