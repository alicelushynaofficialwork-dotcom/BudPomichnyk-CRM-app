import { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  'Головна': undefined;
  'Клієнти': undefined;
  'Об’єкти': undefined;
  'Фото': undefined;
  'Нагадування': undefined;
  'Гроші': undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  ClientDetail: { clientId: string };
  ObjectDetail: { objectId: string };
  AddClient: undefined;
  AddObject: undefined;
  AddReminder: undefined;
  MasterProfile: undefined;
  AppDescription: undefined;
};
