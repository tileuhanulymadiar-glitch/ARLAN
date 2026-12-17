// После сборки разрешаем запуск без сервера. Исходники остаются без изменений.
import { readFile, writeFile } from 'node:fs/promises'

const html = await readFile('dist/index.html', 'utf8')
const catalog = JSON.parse(await readFile('dist/data/catalog.json', 'utf8'))
const offline =
  'if(location.protocol === "file:") window.ARLAN_CATALOG = ' + JSON.stringify(catalog) + '\n'

await writeFile('dist/data/offline.js', offline)
await writeFile(
  'dist/index.html',
  html
    .replaceAll(' crossorigin', '')
    .replace(
      '<script type="module"',
      '<script defer src="./data/offline.js"></script>\n    <script defer',
    ),
)
