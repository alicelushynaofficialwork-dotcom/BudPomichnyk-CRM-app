import { ClientSource, ClientStatus, ObjectStatus, ObjectType, PhotoCategory, ReminderType } from '../types';

export const clientStatuses: ClientStatus[] = ['Новий', 'Чекає дзвінка', 'Замір', 'Кошторис', 'В роботі', 'Завершений', 'Відмова'];
export const clientSources: ClientSource[] = ['Рекомендація', 'OLX', 'Instagram', 'Facebook', 'Сайт', 'Інше'];
export const objectTypes: ObjectType[] = [
  'Ремонт квартири',
  'Ванна',
  'Кухня',
  'Вікна',
  'Двері',
  'Електрика',
  'Сантехніка',
  'Дах',
  'Фасад',
  'Інше'
];
export const objectStatuses: ObjectStatus[] = ['Нова заявка', 'Замір', 'Кошторис надіслано', 'В роботі', 'Завершено', 'Гарантія'];
export const photoCategories: PhotoCategory[] = ['До', 'Процес', 'Після', 'Дефекти', 'Матеріали', 'Чеки / документи'];
export const reminderTypes: ReminderType[] = [
  'Передзвонити клієнту',
  'Виїхати на замір',
  'Надіслати кошторис',
  'Купити матеріали',
  'Прийняти оплату',
  'Перевірити об’єкт',
  'Гарантійний дзвінок',
  'Інше'
];
