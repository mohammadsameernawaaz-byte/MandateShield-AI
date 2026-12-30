import { defaultUserSettings } from '../data/mockSettings'

export async function mockLogin({ email, password }) {
  await new Promise((resolve) => setTimeout(resolve, 900))

  if (email === 'invalid@mandateshield.test') {
    throw new Error('We could not find an account with this email.')
  }

  if (password === 'wrong') {
    throw new Error('The password you entered is incorrect.')
  }

  return {
    user: { name: defaultUserSettings.profile.fullName, email },
    token: 'mock-session-token',
  }
}

export async function mockRegister({ fullName, email }) {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (email === 'existing@mandateshield.test') {
    throw new Error('An account already exists with this email.')
  }

  return {
    user: { name: fullName, email },
    token: 'mock-session-token',
  }
}
