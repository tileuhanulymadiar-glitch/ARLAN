// Ключи цветов используются в адресах страниц и именах папок с фотографиями.
export const palette = {
  Чёрный: ['black', '#1b1d22'],
  Молочный: ['cream', '#f4eee2'],
  Графит: ['graphite', '#484950'],
  Песочный: ['sand', '#d2ab7c'],
  Синий: ['blue', '#2850bc'],
  Серый: ['grey', '#c8cacc'],
  Белый: ['white', '#fff'],
  Серебристый: ['silver', '#b4bec9'],
  Оранжевый: ['orange', '#ee5f29'],
  Зелёный: ['green', '#1a5741'],
  Бордовый: ['wine', '#7e263a'],
  Красный: ['red', '#cd2e37'],
  Фиолетовый: ['purple', '#5e3b68'],
  Оливковый: ['olive', '#737955'],
  Терракотовый: ['clay', '#b5583e'],
  'Тёмно-синий': ['navy', '#1d304d'],
  Розовый: ['pink', '#e9a9b7'],
  Коричневый: ['brown', '#694230'],
}

export const colorNames = (p) => [p.baseColor ?? p.color, ...(p.variants ?? [])]
export const colorKey = (color) => palette[color]?.[0]
export const itemKey = (p) => (p.tone ? p.id + '~' + p.tone : p.id)
export function withColor(p, color) {
  const base = p.baseColor ?? p.color
  if (color === p.color || !colorNames(p).includes(color)) return p
  return { ...p, baseColor: base, color, tone: color === base ? '' : colorKey(color) }
}
export function indexProducts(products) {
  const index = new Map()
  for (const p of products)
    for (const color of colorNames(p)) {
      const option = withColor(p, color)
      index.set(itemKey(option), option)
    }
  return index
}
export const listOptions = (p) =>
  p.tone ? ['product', 'model'] : ['product', 'model', 'detail', 'reverse', 'side']
export const pictureFolder = (p) => p.id + (p.tone ? '/' + p.tone : '')
