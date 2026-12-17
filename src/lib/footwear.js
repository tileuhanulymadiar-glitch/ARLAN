// Диапазоны длины стопы в миллиметрах для демонстрационной сетки ARLAN.
const limits = [230, 236, 243, 250, 256, 263, 270, 276, 283, 290, 296]
export const shoeChart = limits.map((max, i) => ({
  size: String(36 + i),
  min: i === 0 ? 225 : limits[i - 1] + 1,
  max,
}))
export const shoeSizes = shoeChart.map((row) => row.size)
export const isShoe = (p) => p.category === 'Обувь'
export const lengthText = (mm) => (mm / 10).toFixed(1).replace('.', ',')
export function sizeFromLength(raw) {
  const value = String(raw).trim().replace(',', '.')
  if (!/^\d{2}(\.\d)?$/.test(value)) return null
  const mm = Math.round(Number(value) * 10)
  return shoeChart.find((row) => mm >= row.min && mm <= row.max)?.size ?? null
}
