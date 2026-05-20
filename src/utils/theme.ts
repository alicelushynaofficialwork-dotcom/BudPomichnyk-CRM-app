export const theme = {
  colors: {
    bg: '#0D0D10',
    surface: '#161618',
    surface2: '#1E1E22',
    border: '#252528',
    muted: '#71717A',
    dim: '#52525B',
    text: '#F4F4F5',
    subtext: '#A1A1AA',
    accent: '#E8530A',
    accent2: '#F59E0B',
    green: '#27A060',
    greenSoft: '#0D3320',
    blue: '#60A5FA',
    blueSoft: '#1E3A5F',
    purple: '#A78BFA',
    purpleSoft: '#2D1B69',
    red: '#F87171',
    redSoft: '#3D1515'
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 14,
    xl: 20
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24
  }
};

export const statusColors: Record<string, { bg: string; fg: string }> = {
  Новий: { bg: theme.colors.blueSoft, fg: theme.colors.blue },
  'Чекає дзвінка': { bg: '#3D2B0A', fg: theme.colors.accent2 },
  Замір: { bg: '#3D2B0A', fg: theme.colors.accent2 },
  Кошторис: { bg: theme.colors.purpleSoft, fg: theme.colors.purple },
  'Кошторис надіслано': { bg: theme.colors.purpleSoft, fg: theme.colors.purple },
  'В роботі': { bg: theme.colors.greenSoft, fg: '#4ADE80' },
  Завершений: { bg: '#0D2B2B', fg: '#2DD4BF' },
  Завершено: { bg: '#0D2B2B', fg: '#2DD4BF' },
  Відмова: { bg: theme.colors.redSoft, fg: theme.colors.red },
  Гарантія: { bg: theme.colors.blueSoft, fg: theme.colors.blue },
  'Нова заявка': { bg: theme.colors.blueSoft, fg: theme.colors.blue },
  'Не оплачено': { bg: theme.colors.redSoft, fg: theme.colors.red },
  Частково: { bg: '#3D2B0A', fg: theme.colors.accent2 },
  Оплачено: { bg: theme.colors.greenSoft, fg: '#4ADE80' },
  Активно: { bg: '#3D2B0A', fg: theme.colors.accent2 },
  Виконано: { bg: theme.colors.greenSoft, fg: '#4ADE80' }
};

export const money = (value: number) =>
  new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', maximumFractionDigits: 0 }).format(value);
