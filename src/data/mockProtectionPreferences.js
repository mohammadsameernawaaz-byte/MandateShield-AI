export const protectionFeatures = [
  {
    id: 'suspiciousTransactions',
    title: 'Suspicious transaction detection',
    description: 'Flag transaction patterns that differ from the account activity shown in your statement.',
    icon: 'shield',
    defaultEnabled: true,
  },
  {
    id: 'unknownMerchants',
    title: 'Unknown merchant alerts',
    description: 'Highlight recurring charges from merchants that have not appeared in your detected payments.',
    icon: 'merchant',
    defaultEnabled: false,
  },
  {
    id: 'duplicatePayments',
    title: 'Duplicate recurring payment detection',
    description: 'Look for recurring charges with matching merchants, amounts, or nearby payment dates.',
    icon: 'duplicate',
    defaultEnabled: true,
  },
  {
    id: 'newMandates',
    title: 'New recurring mandate detection',
    description: 'Alert when a new repeated payment pattern is identified in supported statement data.',
    icon: 'repeat',
    defaultEnabled: true,
  },
  {
    id: 'renewalReminders',
    title: 'Subscription renewal reminders',
    description: 'Show reminders ahead of predicted subscription renewal dates.',
    icon: 'calendar',
    defaultEnabled: true,
  },
  {
    id: 'unusualTransactions',
    title: 'Unusual transaction alerts',
    description: 'Highlight unusually large or out-of-pattern transactions for your review.',
    icon: 'activity',
    defaultEnabled: true,
  },
]

export const defaultProtectionPreferences = {
  monthlyBudget: '15000',
  recurringPaymentThreshold: '2500',
  sensitivity: 'medium',
}

export function createDefaultProtectionPreferences() {
  return {
    features: Object.fromEntries(
      protectionFeatures.map((feature) => [feature.id, feature.defaultEnabled]),
    ),
    monthlyBudget: defaultProtectionPreferences.monthlyBudget,
    recurringPaymentThreshold: defaultProtectionPreferences.recurringPaymentThreshold,
    sensitivity: defaultProtectionPreferences.sensitivity,
  }
}

export const protectionSensitivityOptions = [
  {
    id: 'low',
    label: 'Low',
    description: 'Fewer alerts; highlight only stronger signals.',
  },
  {
    id: 'medium',
    label: 'Medium',
    description: 'A balanced level of alerts and review prompts.',
  },
  {
    id: 'high',
    label: 'High',
    description: 'More activity is flagged for your review.',
  },
]
