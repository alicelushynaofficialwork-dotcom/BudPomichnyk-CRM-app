import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { AppData, Client, ObjectPhoto, PortfolioItem, Reminder, WorkObject } from '../types';
import { mockData } from './mockData';
import { loadData, saveData } from './storage';

type DataContextValue = AppData & {
  ready: boolean;
  addClient: (client: Omit<Client, 'id'>) => void;
  addObject: (object: Omit<WorkObject, 'id'>) => void;
  addPhoto: (photo: Omit<ObjectPhoto, 'id' | 'createdAt'>) => void;
  addReminder: (reminder: Omit<Reminder, 'id'>) => void;
  completeReminder: (id: string) => void;
  createPortfolio: (item: Omit<PortfolioItem, 'id'>) => void;
};

const DataContext = createContext<DataContextValue | null>(null);

const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.round(Math.random() * 1000)}`;

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(mockData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadData()
      .then(setData)
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) {
      saveData(data);
    }
  }, [data, ready]);

  const value = useMemo<DataContextValue>(
    () => ({
      ...data,
      ready,
      addClient: (client) =>
        setData((current) => ({
          ...current,
          clients: [{ ...client, id: makeId('client') }, ...current.clients]
        })),
      addObject: (object) =>
        setData((current) => ({
          ...current,
          objects: [{ ...object, id: makeId('object') }, ...current.objects]
        })),
      addPhoto: (photo) =>
        setData((current) => ({
          ...current,
          photos: [{ ...photo, id: makeId('photo'), createdAt: new Date().toISOString() }, ...current.photos]
        })),
      addReminder: (reminder) =>
        setData((current) => ({
          ...current,
          reminders: [{ ...reminder, id: makeId('reminder') }, ...current.reminders]
        })),
      completeReminder: (id) =>
        setData((current) => ({
          ...current,
          reminders: current.reminders.map((reminder) =>
            reminder.id === id ? { ...reminder, status: 'Виконано' } : reminder
          )
        })),
      createPortfolio: (item) =>
        setData((current) => ({
          ...current,
          portfolio: [{ ...item, id: makeId('portfolio') }, ...current.portfolio]
        }))
    }),
    [data, ready]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used inside DataProvider');
  }
  return context;
}
