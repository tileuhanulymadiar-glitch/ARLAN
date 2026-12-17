import logoSource from '../assets/arlan.svg?raw'
import invoiceStyle from '../styles/receipt.css?raw'

export function saveInvoice(element, orderNumber) {
  const copy = element.cloneNode(true)
  copy
    .querySelector('img')
    .setAttribute('src', 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(logoSource))
  // Serialize trusted markup and escape the customer's text before saving.
  const body = new XMLSerializer().serializeToString(copy)
  const html = `<!doctype html>
<html lang="${document.documentElement.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src data:; img-src data:">
  <title>ARLAN ${orderNumber}</title>
  <link rel="stylesheet" href="data:text/css;charset=utf-8,${encodeURIComponent(invoiceStyle)}">
</head>
<body>${body}</body>
</html>`
  const file = new Blob([html], { type: 'text/html;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(file)
  a.download = 'ARLAN-' + orderNumber + '.html'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1500)
}
