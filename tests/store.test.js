import { translate } from '../src/i18n/translate.js'
import { colorNames } from '../src/lib/colors.js'
import { indexProducts, pictureFolder, listOptions, withColor, itemKey } from '../src/lib/colors.js'
import { sizeFromLength } from '../src/lib/footwear.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { validProducts, match, productPath, filterProducts } from '../src/lib/catalog.js'
import { slides } from '../src/config/content.js'
import { delivery, orderStatus, totals, findPromotion } from '../src/lib/pricing.js'
import { validQty, recentList } from '../src/lib/storage.js'
import { validate } from '../src/lib/validation.js'

const products = JSON.parse(readFileSync('public/data/catalog.json', 'utf8'))
const example = products[0]

test('Каталог содержит все модели с главной страницы и файлы для галереи', () => {
  assert.ok(products.length && validProducts(products))
  for (const slide of slides) assert.ok(products.some((p) => p.id === slide.item))
  for (const p of indexProducts(products).values()) {
    for (const view of listOptions(p)) {
      assert.ok(
        statSync('public/images/products/' + pictureFolder(p) + '/' + view + '.webp').size > 0,
      )
    }
    if (!p.tone) assert.ok(statSync('public/videos/' + p.id + '.mp4').size > 0)
  }
})
test('В каталоге недопустимы дубликаты, пути, неизвестные размеры и неверные цены', () => {
  assert.equal(validProducts([example, example]), false)
  for (const patch of [
    { id: '../outside' },
    { sizes: ['S', 'S'] },
    { sizes: ['bad'] },
    { price: 0 },
    { price: 0.5 },
  ]) {
    assert.equal(validProducts([{ ...example, ...patch }]), false)
  }
})
test('Поиск учитывает цвет и регистр, а также буквы е и ё', () => {
  const p = { ...example, color: 'Чёрный' }
  assert.ok(match(p, '  чЕРНый  '))
  assert.ok(match(p, 'ARLAN'))
  assert.equal(match(p, 'несуществующая модель'), false)
  assert.equal(productPath(p), '/product/' + p.id)
})
test('Промокод даёт 10%, порог бесплатной доставки проверяется после скидки', () => {
  const rows = [{ p: { price: 25000 }, qty: 2 }]
  assert.deepEqual(totals(rows), { sum: 50000, discount: 0, count: 2 })
  const result = totals(rows, findPromotion('ARLAN10'))
  assert.equal(result.discount, 5000)
  assert.equal(delivery(result.sum - result.discount, false), 1800)
  assert.equal(delivery(50000, false), 0)
  assert.equal(delivery(1000, true), 0)
})
test('Количество ограничено целыми числами от 1 до 99', () => {
  for (const qty of ['1', 0, 100, -1, 1.5, null]) assert.equal(validQty(qty), false)
  for (const qty of [1, 99]) assert.equal(validQty(qty), true)
})
test('Доставка и самовывоз различаются по статусу и проверке адреса', () => {
  const form = {
    name: 'Анна Тестова',
    phone: '+7 700 000 00 00',
    email: 'test@example.com',
    address: '',
    pickup: true,
  }
  assert.deepEqual(validate(form), {})
  assert.ok(validate({ ...form, pickup: false }).address)
  assert.deepEqual(validate({ ...form, pickup: false, address: 'Алматы, ул. Примерная, 1' }), {})
  assert.equal(orderStatus({ pickup: true, stage: 2 }), 'Готов к выдаче')
  assert.equal(orderStatus({ pickup: false, stage: 2 }), 'В пути')
})

test('Фильтры сочетаются, сортировка не меняет исходный массив', () => {
  const sample = [
    { ...example, id: 'a', price: 200, sizes: ['M'], color: 'Белый', finish: 'Принт' },
    { ...example, id: 'b', price: 100, sizes: ['S', 'M'], color: 'Синий', finish: 'Принт' },
    { ...example, id: 'c', price: 80, sizes: ['S'], color: 'Синий', finish: 'Наклейка' },
  ]
  const params = new URLSearchParams('size=M&color=Синий&color=Белый&finish=Принт&sort=low')
  assert.deepEqual(
    filterProducts(sample, params).map((x) => x.id),
    ['b', 'a'],
  )
  assert.equal(sample[0].id, 'a')
  params.set('finish', 'Наклейка')
  assert.equal(filterProducts(sample, params).length, 0)
})

test('Код DAULET даёт 20% на товары независимо от регистра и пробелов', () => {
  const promo = findPromotion('  dauLet ')
  assert.deepEqual(promo, { code: 'DAULET', percent: 20 })
  assert.equal(findPromotion('DAULET ARLAN10'), null)
  assert.equal(findPromotion('DAULET20'), null)
  assert.equal(findPromotion(20), null)
  const rows = [
    { p: { price: 39900 }, qty: 1 },
    { p: { price: 18900 }, qty: 1 },
  ]
  assert.deepEqual(totals(rows, promo), { count: 2, sum: 58800, discount: 11760 })
  assert.equal(delivery(58800 - 11760, false), 1800)
  assert.equal(delivery(58800 - 11760, true), 0)
  assert.equal(totals(rows, findPromotion('arlan10')).discount, 5880)
})

test('DAULETTIGER даёт 70% на товары и не меняет стоимость доставки', () => {
  const promo = findPromotion('  dauletTiger  ')
  assert.deepEqual(promo, { code: 'DAULETTIGER', percent: 70 })
  assert.equal(findPromotion('DAULETTIGER DAULET'), null)
  const rows = [{ p: { price: 47900 }, qty: 2 }]
  const { sum, discount } = totals(rows, promo)
  assert.equal(discount, 67060)
  assert.equal(sum - discount, 28740)
  assert.equal(delivery(sum - discount, false), 1800)
  assert.equal(delivery(sum - discount, true), 0)
})

test('Подбор EU по длине стопы, включая границы и запятую', () => {
  assert.equal(sizeFromLength('26,5'), '42')
  assert.equal(sizeFromLength('26.3'), '41')
  assert.equal(sizeFromLength('26.4'), '42')
  assert.equal(sizeFromLength('27'), '42')
  assert.equal(sizeFromLength('27,1'), '43')
  assert.equal(sizeFromLength('22.5'), '36')
  assert.equal(sizeFromLength('29,6'), '46')
  for (const value of ['29,7', '22,4', '1e1', '0', '', null, '-23', '26,58'])
    assert.equal(sizeFromLength(value), null)
  for (let mm = 225; mm <= 296; mm++) {
    const eu = sizeFromLength(mm / 10)
    assert.ok(products.some((p) => p.category === 'Обувь' && p.sizes.includes(eu)))
  }
})

test('У обуви отдельные размеры и ограничения по цене', () => {
  const shoes = products.filter((p) => p.category === 'Обувь')
  assert.equal(shoes.length, 6)
  assert.equal(validProducts([{ ...shoes[0], sizes: ['M'] }]), false)
  assert.equal(validProducts([{ ...example, sizes: ['42'] }]), false)
  assert.equal(filterProducts(products, new URLSearchParams('category=Обувь&size=42')).length, 6)
  const params = new URLSearchParams('category=Обувь&size=36&max=29900')
  assert.deepEqual(
    filterProducts(products, params).map((p) => p.id),
    ['medeu'],
  )
  params.set('max', '29899')
  assert.deepEqual(filterProducts(products, params), [])
  params.set('max', 'ошибка')
  assert.equal(filterProducts(products, params).length, 3)
})
test('В истории только четыре последние модели без дублей', () => {
  const prev = ['medeu', 'kanyon', 'pulse', 'turan']
  assert.deepEqual(recentList(prev, 'pulse'), ['pulse', 'medeu', 'kanyon', 'turan'])
  assert.deepEqual(recentList(prev, 'irbis'), ['irbis', 'medeu', 'kanyon', 'pulse'])
})

test('Поиск по нескольким словам различает точный размер и часть названия', () => {
  assert.deepEqual(
    products.filter((p) => match(p, '42 кеды')).map((p) => p.id),
    ['retro', 'medeu'],
  )
  assert.equal(products.filter((p) => match(p, 'Кроссовки 42')).length, 3)
  assert.equal(products.filter((p) => match(p, 'кеды 46')).length, 0)
  assert.ok(match(example, '  irbis   m '))
  assert.equal(match({ ...example, sizes: ['XL'] }, 'L'), false)
})

test('Цвет меняет ключ модели, ссылку и результат поиска', () => {
  const p = withColor(example, 'Синий')
  assert.equal(itemKey(p), 'irbis~blue')
  assert.equal(productPath(p), '/product/irbis?color=blue')
  assert.equal(itemKey(withColor(p, 'Чёрный')), 'irbis')
  assert.equal(indexProducts(products).size, 60)
  assert.equal(filterProducts(products, new URLSearchParams('color=Синий&q=irbis'))[0].tone, 'blue')
  assert.equal(products.length, 20)
  assert.ok(products.every((p) => colorNames(p).length === 3))
  assert.equal(validProducts([{ ...example, variants: ['Чёрный'] }]), false)
})

test('Поиск выдаёт вариант на русском, английском и казахском', () => {
  for (const q of ['синий Irbis', 'blue Irbis', 'көк Irbis']) {
    const results = filterProducts(products, new URLSearchParams({ q }))
    assert.deepEqual(results.map(itemKey), ['irbis~blue'])
  }
  for (const q of ['оранжевый', 'orange', 'қызғылт сары']) {
    const results = filterProducts(products, new URLSearchParams({ q }))
    assert.deepEqual(results.map(itemKey), ['irbis~orange'])
  }
})
test('Для каждого товара и цвета есть переводы', () => {
  for (const p of products) {
    for (const text of [
      p.name,
      p.detail,
      p.care,
      p.fabric,
      p.category,
      p.finish,
      ...colorNames(p),
    ]) {
      assert.doesNotMatch(translate(text, 'en'), /[А-Яа-яЁё]/)
      assert.ok(translate(text, 'kk')?.trim())
    }
  }
})
