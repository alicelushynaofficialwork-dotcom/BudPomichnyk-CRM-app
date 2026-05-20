import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppData } from '../types';
import { mockData } from './mockData';

const STORAGE_KEY = '@budpomichnyk-crm/data-v2';

export async function loadData(): Promise<AppData> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
    return mockData;
  }

  return JSON.parse(raw) as AppData;
}

export async function saveData(data: AppData) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
