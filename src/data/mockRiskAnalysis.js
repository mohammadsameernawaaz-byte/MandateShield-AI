export const riskSignals = [
  {
    id: 'subscription-price-increase',
    category: 'Subscription price increase',
    merchant: 'Adobe Creative Cloud',
    title: 'Monthly charge rose by ₹499',
    score: 58,
    explanation: 'The latest recurring amount is higher than the established monthly price. This is a billing change to verify, not a confirmed loss.',
    factors: [
      { label: 'Price variance', points: 26, detail: '₹3,996 vs ₹3,497 on the prior charge (+14.3%).' },
      { label: 'Recurring charge pattern', points: 20, detail: 'Similar merchant debit appeared in 5 consecutive months.' },
      { label: 'Recent change', points: 12, detail: 'The increased amount first appeared in May 2026.' },
    ],
    evidence: [
      { date: '28 Jun 2026', description: 'Adobe Creative Cloud', amount: 3996 },
      { date: '28 May 2026', description: 'Adobe Creative Cloud', amount: 3996 },
      { date: '28 Apr 2026', description: 'Adobe Creative Cloud', amount: 3497 },
    ],
    nextAction: 'Check the plan renewal notice or merchant billing page to confirm the new price.',
    actionLabel: 'Review subscriptions',
    actionHref: '/subscriptions',
  },
  {
    id: 'unusual-transaction',
    category: 'Unusual transaction',
    merchant: 'New merchant · MTR*ONLINE',
    title: 'A one-off debit differs from your usual pattern',
    score: 62,
    explanation: 'This debit is larger than your usual day-to-day payments and the merchant has not appeared in the sampled statement history. It may still be a legitimate purchase.',
    factors: [
      { label: 'Amount deviation', points: 24, detail: '₹4,890 is above the statement’s typical non-recurring debit.' },
      { label: 'New merchant', points: 22, detail: 'No matching merchant name was found in the prior sample.' },
      { label: 'One-off timing', points: 16, detail: 'No recurring schedule or matching second debit was identified.' },
    ],
    evidence: [
      { date: '24 Jun 2026', description: 'MTR*ONLINE · Card debit', amount: 4890 },
      { date: 'Previous 90 days', description: 'Matching merchant entries', amount: 0, amountLabel: 'None found' },
    ],
    nextAction: 'Compare the merchant descriptor with your receipts. If you do not recognise it, contact your bank using its official channel.',
    actionLabel: 'Review transactions',
    actionHref: '/dashboard#transactions',
  },
  {
    id: 'duplicate-payment',
    category: 'Possible duplicate payment',
    merchant: 'Cloud Storage Co.',
    title: 'Two similar debits landed close together',
    score: 83,
    explanation: 'Two charges with the same merchant descriptor and amount were recorded within one day. Similar entries can be duplicate billing or separate valid purchases; the statement alone cannot confirm which.',
    factors: [
      { label: 'Amount match', points: 32, detail: 'Both transactions are ₹899.' },
      { label: 'Short interval', points: 28, detail: 'The entries are less than 24 hours apart.' },
      { label: 'Same descriptor', points: 23, detail: 'Both statement descriptions match Cloud Storage Co.' },
    ],
    evidence: [
      { date: '26 Jun 2026 · 09:14', description: 'Cloud Storage Co.', amount: 899 },
      { date: '26 Jun 2026 · 22:41', description: 'Cloud Storage Co.', amount: 899 },
    ],
    nextAction: 'Check the merchant order history and wait for pending authorisations to settle before raising a dispute.',
    actionLabel: 'Review transactions',
    actionHref: '/dashboard#transactions',
  },
  {
    id: 'recurring-anomaly',
    category: 'Recurring payment anomaly',
    merchant: 'UrbanFit Club',
    title: 'The expected monthly debit arrived 8 days later',
    score: 52,
    explanation: 'The merchant usually appears near the start of the month, but this charge posted later than prior cycles. A processing delay can explain the change.',
    factors: [
      { label: 'Date deviation', points: 22, detail: 'Observed on 18 Jun; prior cycles posted between 8–10 Jun.' },
      { label: 'Recurring pattern', points: 17, detail: 'The same merchant has appeared in 4 previous months.' },
      { label: 'Amount stability', points: 13, detail: 'The ₹799 amount matches the recent recurring charge.' },
    ],
    evidence: [
      { date: '18 Jun 2026', description: 'UrbanFit Club', amount: 799 },
      { date: '10 May 2026', description: 'UrbanFit Club', amount: 799 },
      { date: '09 Apr 2026', description: 'UrbanFit Club', amount: 799 },
    ],
    nextAction: 'Check whether the merchant changed its billing date. Review the next cycle if the shift repeats.',
    actionLabel: 'View upcoming payments',
    actionHref: '/upcoming',
  },
  {
    id: 'essential-payment',
    category: 'Essential payment classification',
    merchant: 'HDFC Life Insurance',
    title: 'Stable monthly insurance commitment identified',
    score: 14,
    explanation: 'The debit amount and monthly timing are consistent across the sample. This low score reflects a routine essential commitment rather than an irregular risk signal.',
    factors: [
      { label: 'Essential category match', points: 8, detail: 'Merchant descriptor aligns with an insurance payment.' },
      { label: 'Recurring cadence', points: 6, detail: '₹1,500 appeared monthly with no detected amount change.' },
    ],
    evidence: [
      { date: '28 Jun 2026', description: 'HDFC Life Insurance', amount: 1500 },
      { date: '28 May 2026', description: 'HDFC Life Insurance', amount: 1500 },
      { date: '28 Apr 2026', description: 'HDFC Life Insurance', amount: 1500 },
    ],
    nextAction: 'Confirm the premium and renewal terms against your policy schedule.',
    actionLabel: 'View upcoming payments',
    actionHref: '/upcoming',
  },
]

export const averageSignalScore = Math.round(
  riskSignals.reduce((total, signal) => total + signal.score, 0) / riskSignals.length,
)

export function getRiskLevel(score) {
  if (score >= 75) return { label: 'High review priority', color: 'red' }
  if (score >= 60) return { label: 'Elevated', color: 'amber' }
  if (score >= 30) return { label: 'Moderate', color: 'blue' }
  return { label: 'Low', color: 'green' }
}
