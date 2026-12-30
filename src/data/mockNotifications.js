export const notificationChannels = [
  { id: 'email', label: 'Email' },
  { id: 'push', label: 'Push' },
  { id: 'inApp', label: 'In-app' },
]

export const notificationCategories = [
  {
    id: 'paymentAlerts',
    title: 'Payment alerts',
    description: 'Get notified about deductions and payment activity.',
    items: [
      { id: 'unexpectedDeductions', label: 'Unexpected deductions', defaults: { email: true, push: true, inApp: true } },
      { id: 'suspiciousPayments', label: 'Suspicious payments', defaults: { email: true, push: true, inApp: true } },
      { id: 'failedPayments', label: 'Failed payments', defaults: { email: true, push: true, inApp: true } },
      { id: 'newRecurringPayments', label: 'New recurring payments', defaults: { email: false, push: true, inApp: true } },
    ],
  },
  {
    id: 'subscriptionAlerts',
    title: 'Subscription alerts',
    description: 'Stay ahead of renewals, duplicates, and price changes.',
    items: [
      { id: 'upcomingRenewals', label: 'Upcoming subscription renewals', defaults: { email: true, push: true, inApp: true } },
      { id: 'autoRenewalReminders', label: 'Auto-renewal reminders', defaults: { email: false, push: true, inApp: true } },
      { id: 'duplicateSubscriptions', label: 'Duplicate subscription alerts', defaults: { email: true, push: true, inApp: true } },
      { id: 'subscriptionPriceChanges', label: 'Subscription price changes', defaults: { email: true, push: true, inApp: true } },
    ],
  },
  {
    id: 'securityAlerts',
    title: 'Security alerts',
    description: 'Review sign-in and account security events promptly.',
    items: [
      { id: 'newLoginAlerts', label: 'New login alerts', defaults: { email: true, push: true, inApp: true } },
      { id: 'unusualAccountActivity', label: 'Unusual account activity', defaults: { email: true, push: true, inApp: true } },
      { id: 'securityChanges', label: 'Security changes', defaults: { email: true, push: true, inApp: true } },
    ],
  },
  {
    id: 'financialReports',
    title: 'Financial reports',
    description: 'Choose how often you receive spending summaries.',
    items: [
      { id: 'monthlySpendingReports', label: 'Monthly spending reports', defaults: { email: true, push: false, inApp: true } },
      { id: 'weeklyFinancialSummaries', label: 'Weekly financial summaries', defaults: { email: false, push: false, inApp: true } },
    ],
  },
]

export function createDefaultNotificationPreferences() {
  return Object.fromEntries(
    notificationCategories.map((category) => [
      category.id,
      Object.fromEntries(category.items.map((item) => [item.id, { ...item.defaults }])),
    ]),
  )
}
