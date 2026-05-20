import { AppData } from '../types';

export const mockData: AppData = {
  masterProfile: {
    name: 'Олександр Кравець',
    role: 'Майстер з ремонту квартир та санвузлів',
    city: 'Київ',
    phone: '+38 067 555 12 34',
    telegram: '@bud_master_kyiv',
    viber: '+38 067 555 12 34',
    experience: '9 років досвіду',
    about: 'Роблю ремонти під ключ, санвузли, кухні, електрику та сантехніку. Працюю з фотофіксацією, зрозумілими строками й прозорими оплатами.'
  },
  clients: [
    {
      id: 'c1',
      name: 'Сергій Іванченко',
      phone: '+38 067 123 45 67',
      address: 'Позняки, вул. Ревуцького 5',
      source: 'Рекомендація',
      comment: 'Хоче плитку Atem, без економії на сантехніці.',
      status: 'В роботі'
    },
    {
      id: 'c2',
      name: 'Оксана Мельник',
      phone: '+38 050 987 65 43',
      address: 'Осокорки, вул. Здолбунівська 11',
      source: 'Instagram',
      comment: 'Потрібна заміна вікон у трьох кімнатах.',
      status: 'Замір'
    },
    {
      id: 'c3',
      name: 'Дмитро Коваль',
      phone: '+38 063 456 78 90',
      address: 'Троєщина, пр. Ватутіна 22',
      source: 'OLX',
      comment: 'Попросив кошторис по електриці на наступний тиждень.',
      status: 'Кошторис'
    },
    {
      id: 'c4',
      name: 'Надія Петренко',
      phone: '+38 067 321 09 87',
      address: 'Солом’янка, вул. Волинська 8',
      source: 'Facebook',
      comment: 'Передзвонити ввечері після 18:00.',
      status: 'Чекає дзвінка'
    }
  ],
  objects: [
    {
      id: 'o1',
      title: 'Ремонт ванної Позняки',
      clientId: 'c1',
      clientName: 'Сергій Іванченко',
      clientPhone: '+38 067 123 45 67',
      address: 'Позняки, вул. Ревуцького 5',
      type: 'Ванна',
      status: 'В роботі',
      startDate: '2026-05-10',
      deadline: '2026-05-30',
      notes: 'Плитка Atem у сірих тонах. Тепла підлога. Акрилова ванна.',
      doneWork: 'Демонтаж старої плитки, нова розводка сантехніки, підготовка стін, тепла підлога, укладання плитки.',
      duration: '20 днів',
      publicVisible: true,
      orderSum: 35000,
      prepayment: 12000,
      materialCosts: 8500,
      paymentStatus: 'Частково'
    },
    {
      id: 'o2',
      title: 'Заміна вікон Осокорки',
      clientId: 'c2',
      clientName: 'Оксана Мельник',
      clientPhone: '+38 050 987 65 43',
      address: 'Осокорки, вул. Здолбунівська 11',
      type: 'Вікна',
      status: 'Замір',
      startDate: '2026-05-23',
      deadline: '2026-06-03',
      notes: 'Три кімнати, потрібні білі профілі та москітні сітки.',
      doneWork: 'Замір прорізів, підбір профілю, підготовка пропозиції для клієнта.',
      duration: '1 день заміру, 2 дні монтажу',
      publicVisible: true,
      orderSum: 42000,
      prepayment: 0,
      materialCosts: 0,
      paymentStatus: 'Не оплачено'
    },
    {
      id: 'o3',
      title: 'Електрика квартири',
      clientId: 'c3',
      clientName: 'Дмитро Коваль',
      clientPhone: '+38 063 456 78 90',
      address: 'Троєщина, пр. Ватутіна 22',
      type: 'Електрика',
      status: 'Кошторис надіслано',
      startDate: '2026-06-01',
      deadline: '2026-06-12',
      notes: 'Розвести нові лінії, щиток і розетки.',
      doneWork: 'Підготовлено план точок, список матеріалів і кошторис.',
      duration: '12 днів',
      publicVisible: false,
      orderSum: 28000,
      prepayment: 0,
      materialCosts: 0,
      paymentStatus: 'Не оплачено'
    },
    {
      id: 'o4',
      title: 'Кухня під ключ Деміївка',
      clientId: 'c1',
      clientName: 'Сергій Іванченко',
      clientPhone: '+38 067 123 45 67',
      address: 'Деміївка, вул. Саксаганського 4',
      type: 'Кухня',
      status: 'Завершено',
      startDate: '2026-04-15',
      deadline: '2026-05-05',
      notes: 'Готово, можна показати в портфоліо.',
      doneWork: 'Демонтаж, електрика, сантехніка, плитка, фарбування, підготовка під меблі та фінальне прибирання.',
      duration: '18 днів',
      publicVisible: true,
      orderSum: 45000,
      prepayment: 45000,
      materialCosts: 18000,
      paymentStatus: 'Оплачено'
    }
  ],
  photos: [
    {
      id: 'p1',
      objectId: 'o1',
      uri: 'sample-before',
      category: 'До',
      caption: 'Стара плитка та труби',
      createdAt: '2026-05-10'
    },
    {
      id: 'p2',
      objectId: 'o1',
      uri: 'sample-process',
      category: 'Процес',
      caption: 'Підготовка стін',
      createdAt: '2026-05-15'
    },
    {
      id: 'p3',
      objectId: 'o4',
      uri: 'sample-after',
      category: 'Після',
      caption: 'Готова кухня',
      createdAt: '2026-05-05'
    },
    {
      id: 'p4',
      objectId: 'o4',
      uri: 'sample-before',
      category: 'До',
      caption: 'Кухня до ремонту',
      createdAt: '2026-04-15'
    }
  ],
  reminders: [
    {
      id: 'r1',
      title: 'Передзвонити клієнту',
      date: '2026-05-21',
      time: '10:00',
      clientId: 'c2',
      clientName: 'Оксана Мельник',
      objectId: 'o2',
      objectTitle: 'Заміна вікон Осокорки',
      status: 'Активно'
    },
    {
      id: 'r2',
      title: 'Прийняти оплату',
      date: '2026-05-21',
      time: '14:00',
      clientId: 'c1',
      clientName: 'Сергій Іванченко',
      objectId: 'o1',
      objectTitle: 'Ремонт ванної Позняки',
      status: 'Активно'
    },
    {
      id: 'r3',
      title: 'Надіслати кошторис',
      date: '2026-05-22',
      time: '09:30',
      clientId: 'c3',
      clientName: 'Дмитро Коваль',
      objectId: 'o3',
      objectTitle: 'Електрика квартири',
      status: 'Активно'
    }
  ],
  portfolio: [
    {
      id: 'pf1',
      objectId: 'o4',
      title: 'Кухня під ключ',
      beforePhoto: 'sample-before',
      afterPhoto: 'sample-after',
      description: 'Демонтаж, електрика, плитка, сантехніка та підготовка робочої зони.',
      district: 'Київ, Деміївка',
      duration: '18 днів'
    }
  ],
  reviews: [
    {
      id: 'rev1',
      clientName: 'Сергій Іванченко',
      objectId: 'o4',
      rating: 5,
      text: 'Майстер усе пояснював простими словами, показував фото процесу і вклався у строк.',
      date: '2026-05-06'
    },
    {
      id: 'rev2',
      clientName: 'Оксана Мельник',
      objectId: 'o2',
      rating: 5,
      text: 'Швидко приїхав на замір, одразу записав усі деталі й надіслав зрозумілу пропозицію.',
      date: '2026-05-23'
    }
  ]
};
