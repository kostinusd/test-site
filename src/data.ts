export type Category = 'apartments' | 'penthouses' | 'houses' | 'commercial'

export type ArtKind = 'classic' | 'tower' | 'forest' | 'heritage' | 'mansion' | 'villa'

export interface Property {
  id: string
  title: string
  category: Category
  categoryLabel: string
  district: string
  address: string
  area: number
  rooms: number | null
  roomsLabel: string
  detailLabel: string
  price: number
  badge: 'Эксклюзив' | 'Новинка' | 'Сдано'
  art: ArtKind
  description: string
  highlights: string[]
  specs: { label: string; value: string }[]
}

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'apartments', label: 'Квартиры' },
  { id: 'penthouses', label: 'Пентхаусы' },
  { id: 'houses', label: 'Загородные дома' },
  { id: 'commercial', label: 'Коммерция' },
]

export const properties: Property[] = [
  {
    id: 'ostozhenka',
    title: 'Резиденция на Остоженке',
    category: 'apartments',
    categoryLabel: 'Квартира',
    district: 'Хамовники',
    address: 'ул. Остоженка, «Золотая миля»',
    area: 128,
    rooms: 3,
    roomsLabel: '3 комнаты',
    detailLabel: '7 из 9 этажей',
    price: 186_000_000,
    badge: 'Эксклюзив',
    art: 'classic',
    description:
      'Квартира с авторской отделкой в клубном доме на Остоженке. Высокие потолки 3,4 м, панорамные окна во двор-сад и кабинет с библиотекой. Дом с консьержем и подземным паркингом на два места.',
    highlights: ['Потолки 3,4 м', 'Двор-сад без машин', 'Подземный паркинг, 2 места', 'Авторская отделка'],
    specs: [
      { label: 'Площадь', value: '128 м²' },
      { label: 'Комнаты', value: '3' },
      { label: 'Этаж', value: '7 из 9' },
      { label: 'Отделка', value: 'Авторская' },
      { label: 'Паркинг', value: '2 места' },
      { label: 'Год дома', value: '2019' },
    ],
  },
  {
    id: 'presnya',
    title: 'Пентхаус с видом на Москва-Сити',
    category: 'penthouses',
    categoryLabel: 'Пентхаус',
    district: 'Пресня',
    address: 'Пресненская наб., башня у реки',
    area: 214,
    rooms: 4,
    roomsLabel: '4 комнаты',
    detailLabel: '42 этаж, терраса 60 м²',
    price: 420_000_000,
    badge: 'Новинка',
    art: 'tower',
    description:
      'Двухуровневый пентхаус на 42-м этаже с круговой панорамой на Москва-Сити и Москву-реку. Собственная терраса 60 м², каминная гостиная и мастер-спальня с гардеробной и ванной у окна.',
    highlights: ['Терраса 60 м²', 'Два уровня', 'Панорама 270°', 'Камин в гостиной'],
    specs: [
      { label: 'Площадь', value: '214 м²' },
      { label: 'Комнаты', value: '4' },
      { label: 'Этаж', value: '42' },
      { label: 'Терраса', value: '60 м²' },
      { label: 'Уровни', value: '2' },
      { label: 'Отделка', value: 'Под чистовую премиум' },
    ],
  },
  {
    id: 'rublevka',
    title: 'Дом в сосновом бору',
    category: 'houses',
    categoryLabel: 'Загородный дом',
    district: 'Рублёво-Успенское ш.',
    address: 'посёлок в 12 км от МКАД',
    area: 460,
    rooms: 5,
    roomsLabel: '5 спален',
    detailLabel: 'Участок 28 соток',
    price: 310_000_000,
    badge: 'Эксклюзив',
    art: 'forest',
    description:
      'Двухэтажный дом из клеёного бруса и натурального камня на участке с вековыми соснами. Бассейн, SPA-зона, гостевой дом и гараж на три автомобиля. Закрытый посёлок с охраной.',
    highlights: ['Участок 28 соток', 'Бассейн и SPA', 'Гостевой дом', 'Охраняемый посёлок'],
    specs: [
      { label: 'Площадь дома', value: '460 м²' },
      { label: 'Спальни', value: '5' },
      { label: 'Участок', value: '28 соток' },
      { label: 'Этажность', value: '2' },
      { label: 'Гараж', value: '3 места' },
      { label: 'До МКАД', value: '12 км' },
    ],
  },
  {
    id: 'patriki',
    title: 'Квартира в доходном доме',
    category: 'apartments',
    categoryLabel: 'Квартира',
    district: 'Патриаршие пруды',
    address: 'Малый Патриарший пер.',
    area: 96,
    rooms: 2,
    roomsLabel: '2 комнаты',
    detailLabel: '4 из 6 этажей',
    price: 142_000_000,
    badge: 'Сдано',
    art: 'heritage',
    description:
      'Квартира в отреставрированном доходном доме начала XX века в двух минутах от Патриарших прудов. Лепнина, дубовый паркет «ёлочкой» и окна на тихий переулок. Объект продан — показан как пример закрытой сделки.',
    highlights: ['Историческая лепнина', 'Паркет «ёлочкой»', '2 минуты до прудов', 'Тихий переулок'],
    specs: [
      { label: 'Площадь', value: '96 м²' },
      { label: 'Комнаты', value: '2' },
      { label: 'Этаж', value: '4 из 6' },
      { label: 'Потолки', value: '3,6 м' },
      { label: 'Дом', value: '1912 г., реставрация' },
      { label: 'Статус', value: 'Сделка закрыта' },
    ],
  },
  {
    id: 'tverskaya',
    title: 'Офисный особняк на Тверской',
    category: 'commercial',
    categoryLabel: 'Коммерция',
    district: 'Тверской',
    address: '1-я Тверская-Ямская ул.',
    area: 640,
    rooms: null,
    roomsLabel: 'Особняк',
    detailLabel: '3 этажа + цоколь',
    price: 540_000_000,
    badge: 'Эксклюзив',
    art: 'mansion',
    description:
      'Отдельно стоящий особняк под представительство, частную клинику или бутик-отель. Собственный вход с улицы, внутренний двор и возможность размещения вывески на фасаде. Все коммуникации, отдельный ввод электричества.',
    highlights: ['Отдельный вход', 'Внутренний двор', 'Фасадная вывеска', 'Свободное назначение'],
    specs: [
      { label: 'Площадь', value: '640 м²' },
      { label: 'Этажность', value: '3 + цоколь' },
      { label: 'Назначение', value: 'Свободное' },
      { label: 'Мощность', value: '150 кВт' },
      { label: 'Двор', value: 'Есть' },
      { label: 'Метро', value: '5 минут пешком' },
    ],
  },
  {
    id: 'novaya-riga',
    title: 'Вилла с панорамным остеклением',
    category: 'houses',
    categoryLabel: 'Загородный дом',
    district: 'Новая Рига',
    address: 'коттеджный посёлок у озера',
    area: 380,
    rooms: 4,
    roomsLabel: '4 спальни',
    detailLabel: 'Участок 18 соток',
    price: 245_000_000,
    badge: 'Новинка',
    art: 'villa',
    description:
      'Современная одноэтажная вилла с панорамным остеклением в пол и плоской кровлей. Гостиная-кухня 90 м² выходит на террасу и участок с выходом к озеру. Дом сдан с чистовой отделкой и встроенной кухней.',
    highlights: ['Остекление в пол', 'Выход к озеру', 'Терраса 45 м²', 'Чистовая отделка'],
    specs: [
      { label: 'Площадь дома', value: '380 м²' },
      { label: 'Спальни', value: '4' },
      { label: 'Участок', value: '18 соток' },
      { label: 'Этажность', value: '1' },
      { label: 'Терраса', value: '45 м²' },
      { label: 'До МКАД', value: '19 км' },
    ],
  },
]

export const priceFormatter = new Intl.NumberFormat('ru-RU')

export function formatPrice(value: number): string {
  return priceFormatter.format(value) + ' ₽'
}
