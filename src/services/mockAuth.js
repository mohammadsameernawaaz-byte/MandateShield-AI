import { defaultUserSettings } from '../data/mockSettings'

export function mockLogin({ email }) {
  return {
    user: { name: defaultUserSettings.profile.fullName, email },
    token: 'mock-session-token',
  }
}

export function mockRegister({ fullName, email }) {
  return {
    user: { name: fullName, email },
    token: 'mock-session-token',
  }
}
