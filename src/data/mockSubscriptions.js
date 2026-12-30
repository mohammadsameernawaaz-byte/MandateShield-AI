export const mockSubscriptions = [
  {
    id: 'netflix',
    merchant: 'Netflix',
    initials: 'N',
    amount: 299,
    frequency: 'Monthly',
    lastPayment: '2026-06-02',
    nextPayment: '2026-07-02',
    detectedAt: '2026-02-14',
    riskStatus: 'Price increase',
    priceHistory: [
      { date: '2026-02-02', amount: 199 },
      { date: '2026-03-02', amount: 199 },
      { date: '2026-04-02', amount: 299 },
      { date: '2026-05-02', amount: 299 },
      { date: '2026-06-02', amount: 299 },
    ],
  },
  {
    id: 'spotify',
    merchant: 'Spotify',
    initials: 'S',
    amount: 119,
    frequency: 'Monthly',
    lastPayment: '2026-06-04',
    nextPayment: '2026-07-04',
    detectedAt: '2026-06-21',
    riskStatus: 'No unusual activity',
    priceHistory: [
      { date: '2026-02-04', amount: 119 },
      { date: '2026-03-04', amount: 119 },
      { date: '2026-04-04', amount: 119 },
      { date: '2026-05-04', amount: 119 },
      { date: '2026-06-04', amount: 119 },
    ],
  },
  {
    id: 'amazon-prime',
    merchant: 'Amazon Prime',
    initials: 'a',
    amount: 299,
    frequency: 'Monthly',
    lastPayment: '2026-06-08',
    nextPayment: '2026-07-08',
    detectedAt: '2026-06-20',
    riskStatus: 'No unusual activity',
    priceHistory: [
      { date: '2026-02-08', amount: 299 },
      { date: '2026-03-08', amount: 299 },
      { date: '2026-04-08', amount: 299 },
      { date: '2026-05-08', amount: 299 },
      { date: '2026-06-08', amount: 299 },
    ],
  },
  {
    id: 'adobe-creative-cloud',
    merchant: 'Adobe Creative Cloud',
    initials: 'A',
    amount: 3996,
    frequency: 'Monthly',
    lastPayment: '2026-06-28',
    nextPayment: '2026-07-28',
    detectedAt: '2026-03-09',
    riskStatus: 'Price increase',
    priceHistory: [
      { date: '2026-02-28', amount: 3497 },
      { date: '2026-03-28', amount: 3497 },
      { date: '2026-04-28', amount: 3497 },
      { date: '2026-05-28', amount: 3996 },
      { date: '2026-06-28', amount: 3996 },
    ],
  },
]

export const essentialPayments = [
  {
    id: 'life-insurance',
    merchant: 'HDFC Life Insurance',
    amount: 1500,
    frequency: 'Monthly',
    lastPayment: '2026-06-28',
    nextPayment: '2026-07-28',
    riskStatus: 'On schedule',
  },
  {
    id: 'home-loan',
    merchant: 'Home loan EMI',
    amount: 12000,
    frequency: 'Monthly',
    lastPayment: '2026-06-30',
    nextPayment: '2026-07-30',
    riskStatus: 'On schedule',
  },
]

export function getMonthlyEquivalent(amount, frequency) {
  if (frequency === 'Annual') return amount / 12
  if (frequency === 'Weekly') return (amount * 52) / 12
  if (frequency === 'Quarterly') return amount / 3
  return amount
}
