export const recurringItems = [
  { id: 'netflix', name: 'Netflix', amount: 299, kind: 'subscription', category: 'Entertainment', cadence: 'Monthly', nextDate: '2026-07-02' },
  { id: 'spotify', name: 'Spotify', amount: 119, kind: 'subscription', category: 'Entertainment', cadence: 'Monthly', nextDate: '2026-07-04' },
  { id: 'prime', name: 'Amazon Prime', amount: 299, kind: 'subscription', category: 'Shopping', cadence: 'Monthly', nextDate: '2026-07-08' },
  { id: 'adobe-creative-cloud', name: 'Adobe Creative Cloud', amount: 3996, kind: 'subscription', category: 'Software', cadence: 'Monthly', nextDate: '2026-07-28' },
  { id: 'insurance', name: 'HDFC Life Insurance', amount: 1500, kind: 'insurance', category: 'Insurance', cadence: 'Monthly', nextDate: '2026-07-11' },
  { id: 'home-loan', name: 'Home loan EMI', amount: 12000, kind: 'loan', category: 'Housing', cadence: 'Monthly', nextDate: '2026-07-05' },
]

export const monthlySpending = [
  { month: 'Jan', amount: 12890 },
  { month: 'Feb', amount: 16637 },
  { month: 'Mar', amount: 17117 },
  { month: 'Apr', amount: 17477 },
  { month: 'May', amount: 17706 },
  { month: 'Jun', amount: 18213 },
]

export const recentTransactions = [
  { id: 1, merchant: 'Home loan EMI', category: 'Housing', date: '30 Jun 2026', amount: 12000, status: 'Processed' },
  { id: 2, merchant: 'HDFC Life Insurance', category: 'Insurance', date: '28 Jun 2026', amount: 1500, status: 'Processed' },
  { id: 3, merchant: 'Netflix', category: 'Entertainment', date: '27 Jun 2026', amount: 299, status: 'Processed' },
  { id: 4, merchant: 'Spotify', category: 'Entertainment', date: '26 Jun 2026', amount: 119, status: 'Processed' },
  { id: 5, merchant: 'Amazon Prime', category: 'Shopping', date: '24 Jun 2026', amount: 299, status: 'Processed' },
]

export const priceIncreases = [
  {
    id: 'adobe-creative-cloud',
    merchant: 'Adobe Creative Cloud',
    previousAmount: 3497,
    currentAmount: 3996,
    cadence: 'Monthly plan',
    detectedDate: '28 Jun',
  },
]

export const riskAlerts = [
  {
    id: 'adobe-increase',
    title: 'Adobe Creative Cloud price increase',
    description: `Monthly charge rose from ₹${priceIncreases[0].previousAmount.toLocaleString('en-IN')} to ₹${priceIncreases[0].currentAmount.toLocaleString('en-IN')}.`,
    severity: 'warning',
    amount: priceIncreases[0].currentAmount - priceIncreases[0].previousAmount,
    potentialSaving: priceIncreases[0].currentAmount - priceIncreases[0].previousAmount,
    date: `Detected ${priceIncreases[0].detectedDate}`,
  },
  {
    id: 'duplicate-charge',
    title: 'Possible duplicate charge',
    description: 'Two similar ₹899 transactions appeared within 24 hours.',
    severity: 'danger',
    amount: 899,
    potentialSaving: 899,
    date: 'Detected 26 Jun',
  },
]

export const paymentHistory = [
  { date: '2026-07-02', itemId: 'netflix' },
  { date: '2026-07-04', itemId: 'spotify' },
  { date: '2026-07-05', itemId: 'home-loan' },
  { date: '2026-07-08', itemId: 'prime' },
  { date: '2026-07-11', itemId: 'insurance' },
  { date: '2026-07-28', itemId: 'adobe-creative-cloud' },
]

const categoryColors = {
  Entertainment: '#D7B56D',
  Shopping: '#10B981',
  Software: '#B98E4C',
  Insurance: '#9E978A',
  Housing: '#B98E4C',
}

export const subscriptionCategories = Object.entries(
  recurringItems.filter((item) => item.kind === 'subscription').reduce((totals, item) => {
    totals[item.category] = (totals[item.category] || 0) + item.amount
    return totals
  }, {}),
).map(([name, value]) => ({ name, value, color: categoryColors[name] || '#64748B' }))

export const upcomingPayments = paymentHistory
  .map(({ date, itemId }) => ({
    ...recurringItems.find((item) => item.id === itemId),
    date,
  }))
  .filter((payment) => payment.name)
  .sort((a, b) => a.date.localeCompare(b.date))

export const dashboardSummary = {
  monthlyRecurringExpenses: recurringItems.reduce((total, item) => total + item.amount, 0),
  activeSubscriptions: recurringItems.filter((item) => item.kind === 'subscription').length,
  upcomingPayments: upcomingPayments.length,
  potentialSavings: riskAlerts.reduce((total, alert) => total + alert.potentialSaving, 0),
}
