import { recentTransactions } from '../data/mockDashboard'

export function exportTransactionsCsv() {
  const rows = [
    ['Merchant', 'Category', 'Date', 'Amount (INR)', 'Status'],
    ...recentTransactions.map(({ merchant, category, date, amount, status }) => [merchant, category, date, amount, status]),
  ]
  const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'mandateshield-transactions.csv'
  link.click()
  URL.revokeObjectURL(url)
}
