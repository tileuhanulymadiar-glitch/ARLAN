import { categoryPath } from '../lib/catalog.js'

export const slides = [
  {
    top: 'Новая коллекция',
    drop: 'FW 26',
    lines: ['Дикий', 'характер'],
    item: 'irbis',
    action: 'Смотреть коллекцию',
    path: '/catalog',
  },
  {
    top: 'Линия Campus',
    drop: 'FW 26',
    lines: ['Город', 'и горы'],
    item: 'campus',
    action: 'Смотреть худи',
    path: '/product/campus',
  },
  {
    top: 'Линия Alatau',
    drop: 'SS 26',
    lines: ['Выше', 'облаков'],
    item: 'alatau',
    action: 'Смотреть футболку',
    path: '/product/alatau',
  },
]
export const nav = [
  ['Новинки', '/new'],
  ['Обувь', categoryPath('Обувь')],
  ['Лукбук', '/lookbook'],
  ['О бренде', '/about'],
]
export const info = [
  ['Доставка и оплата', '/delivery'],
  ['Мои заказы', '/orders'],
]
