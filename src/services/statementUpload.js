import { dashboardSummary, priceIncreases, recentTransactions } from '../data/mockDashboard'

export const MAX_STATEMENT_SIZE_BYTES = 10 * 1024 * 1024

const allowedExtensions = ['pdf', 'csv']

export function validateStatementFile(file) {
  const extension = file.name.split('.').pop()?.toLowerCase()

  if (!allowedExtensions.includes(extension)) {
    return 'Choose a PDF or CSV statement.'
  }

  if (file.size === 0) {
    return 'This file is empty. Choose a statement with data.'
  }

  if (file.size > MAX_STATEMENT_SIZE_BYTES) {
    return 'The file exceeds the 10 MB limit. Choose a smaller statement.'
  }

  return ''
}

export function mockPreviewStatement(file) {
  if (!file) {
    throw new Error('Choose a PDF or CSV file before continuing.')
  }

  const validationError = validateStatementFile(file)
  if (validationError) {
    throw new Error(validationError)
  }

  return {
    source: 'mock',
    fileName: file.name,
    results: {
      totalTransactions: recentTransactions.length,
      recurringPayments: dashboardSummary.activeSubscriptions,
      possiblePriceIncreases: priceIncreases.length,
      upcomingDeductions: dashboardSummary.upcomingPayments,
    },
  }
}
