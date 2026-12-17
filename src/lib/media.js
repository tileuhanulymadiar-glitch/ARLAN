import { pictureFolder } from './colors.js'
import logo from '../assets/arlan.svg?url'
export { logo }
const base = import.meta.env.BASE_URL
export const campaign = ['irbis', 'campus', 'alatau', 'irbis-mobile'].map(
  (id) => base + 'images/campaign/' + id + '.webp',
)
export const fitVideo = (id) => base + 'videos/' + id + '.mp4'
export const productPhoto = (p, view = 'product') =>
  base + 'images/products/' + pictureFolder(p) + '/' + view + '.webp'
