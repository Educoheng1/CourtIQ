// Converts an array of flat response objects into a downloadable CSV file.

function escapeCsvValue(value) {
  if (value === null || value === undefined) return ''
  const stringValue = Array.isArray(value) ? value.join('; ') : String(value)
  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`
  }
  return stringValue
}

export function toCsv(rows) {
  if (!rows || rows.length === 0) return ''

  // Collect the full set of columns across all rows, since optional /
  // conditional questions mean not every response has the same shape.
  const columnSet = new Set()
  rows.forEach((row) => {
    Object.keys(row).forEach((key) => columnSet.add(key))
  })
  const columns = Array.from(columnSet)

  const header = columns.map(escapeCsvValue).join(',')
  const body = rows
    .map((row) => columns.map((col) => escapeCsvValue(row[col])).join(','))
    .join('\n')

  return `${header}\n${body}`
}

export function downloadCsv(filename, rows) {
  const csv = toCsv(rows)
  if (!csv) return false

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
  return true
}
