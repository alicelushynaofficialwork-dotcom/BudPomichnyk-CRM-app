export type ClientStatus =
  | 'Новий'
  | 'Чекає дзвінка'
  | 'Замір'
  | 'Кошторис'
  | 'В роботі'
  | 'Завершений'
  | 'Відмова';

export type ClientSource = 'Рекомендація' | 'OLX' | 'Instagram' | 'Facebook' | 'Сайт' | 'Інше';

export type ObjectType =
  | 'Ремонт квартири'
  | 'Ванна'
  | 'Кухня'
  | 'Вікна'
  | 'Двері'
  | 'Електрика'
  | 'Сантехніка'
  | 'Дах'
  | 'Фасад'
  | 'Інше';

export type ObjectStatus = 'Нова заявка' | 'Замір' | 'Кошторис надіслано' | 'В роботі' | 'Завершено' | 'Гарантія';

export type PhotoCategory = 'До' | 'Процес' | 'Після' | 'Дефекти' | 'Матеріали' | 'Чеки / документи';

export type ReminderType =
  | 'Передзвонити клієнту'
  | 'Виїхати на замір'
  | 'Надіслати кошторис'
  | 'Купити матеріали'
  | 'Прийняти оплату'
  | 'Перевірити об’єкт'
  | 'Гарантійний дзвінок'
  | 'Інше';

export type PaymentStatus = 'Не оплачено' | 'Частково' | 'Оплачено';

export type Client = {
  id: string;
  name: string;
  phone: string;
  address: string;
  source: ClientSource;
  comment: string;
  status: ClientStatus;
};

export type WorkObject = {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  address: string;
  type: ObjectType;
  status: ObjectStatus;
  startDate: string;
  deadline: string;
  notes: string;
  doneWork: string;
  duration: string;
  publicVisible: boolean;
  orderSum: number;
  prepayment: number;
  materialCosts: number;
  paymentStatus: PaymentStatus;
};

export type ObjectPhoto = {
  id: string;
  objectId: string;
  uri: string;
  category: PhotoCategory;
  caption: string;
  createdAt: string;
};

export type Reminder = {
  id: string;
  title: ReminderType;
  date: string;
  time: string;
  clientId?: string;
  clientName?: string;
  objectId?: string;
  objectTitle?: string;
  status: 'Активно' | 'Виконано';
};

export type PortfolioItem = {
  id: string;
  objectId: string;
  title: string;
  beforePhoto?: string;
  afterPhoto?: string;
  description: string;
  district: string;
  duration: string;
};

export type MasterProfile = {
  name: string;
  role: string;
  city: string;
  phone: string;
  telegram: string;
  viber: string;
  about: string;
  experience: string;
  avatarUri?: string;
};

export type Review = {
  id: string;
  clientName: string;
  objectId: string;
  rating: number;
  text: string;
  date: string;
};

export type AppData = {
  masterProfile: MasterProfile;
  clients: Client[];
  objects: WorkObject[];
  photos: ObjectPhoto[];
  reminders: Reminder[];
  portfolio: PortfolioItem[];
  reviews: Review[];
};
