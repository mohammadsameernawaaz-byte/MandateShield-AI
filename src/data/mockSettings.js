export const defaultUserSettings = {
  profile: {
    fullName: 'Sameer Patel',
    email: 'sameer.patel@example.com',
    mobileNumber: '',
    dateOfBirth: '',
    address: '',
  },
  account: {
    defaultPeriod: '6 months',
  },
  notifications: {
    priceChanges: true,
    unusualTransactions: true,
    upcomingPayments: false,
  },
}

export const mockAccountInformation = {
  userId: 'Not issued in demo',
  createdAt: null,
  status: 'Demo account',
}

export function copyDefaultUserSettings() {
  return {
    profile: { ...defaultUserSettings.profile },
    account: { ...defaultUserSettings.account },
    notifications: { ...defaultUserSettings.notifications },
  }
}
