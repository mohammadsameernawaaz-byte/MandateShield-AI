import { essentialPayments, mockSubscriptions } from './mockSubscriptions'

const subscriptionCategories = {
  netflix: 'Entertainment',
  spotify: 'Entertainment',
  'amazon-prime': 'Shopping',
  'adobe-creative-cloud': 'Software',
}

const confirmedMandates = new Set(essentialPayments.map((payment) => payment.id))

const recurringSources = [
  ...mockSubscriptions.map((subscription) => ({
    id: subscription.id,
    merchant: subscription.merchant,
    amount: subscription.amount,
    category: subscriptionCategories[subscription.id] || 'Other',
    firstDate: subscription.nextPayment,
    scheduleType: 'predicted',
    confidence: subscription.id === 'amazon-prime' ? 'Medium' : 'High',
    scheduleSource: 'Recurring pattern in mock statement data',
  })),
  ...essentialPayments.map((payment) => ({
    id: payment.id,
    merchant: payment.merchant,
    amount: payment.amount,
    category: payment.id === 'home-loan' ? 'Housing' : 'Insurance',
    firstDate: payment.nextPayment,
    scheduleType: confirmedMandates.has(payment.id) ? 'confirmed' : 'predicted',
    confidence: confirmedMandates.has(payment.id) ? 'Confirmed' : 'Medium',
    scheduleSource: 'Illustrative mock mandate record',
  })),
]

function monthlyDate(firstDate, offset) {
  const [year, month, day] = firstDate.split('-').map(Number)
  const targetMonth = new Date(Date.UTC(year, month - 1 + offset, 1))
  const lastDay = new Date(Date.UTC(targetMonth.getUTCFullYear(), targetMonth.getUTCMonth() + 1, 0)).getUTCDate()
  const paymentDay = Math.min(day, lastDay)
  return [
    targetMonth.getUTCFullYear(),
    String(targetMonth.getUTCMonth() + 1).padStart(2, '0'),
    String(paymentDay).padStart(2, '0'),
  ].join('-')
}

export const upcomingPayments = recurringSources.flatMap((source) =>
  [0, 1, 2].map((monthOffset) => ({
    ...source,
    id: `${source.id}-${monthOffset}`,
    date: monthlyDate(source.firstDate, monthOffset),
    frequency: 'Monthly',
  })),
)

export const availablePaymentMonths = [...new Set(upcomingPayments.map(({ date }) => date.slice(0, 7)))].sort()
export const paymentCategories = [...new Set(upcomingPayments.map(({ category }) => category))].sort()
