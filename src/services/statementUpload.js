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

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds))
}

export async function mockUploadStatement(file, onProgress) {
  if (!file) {
    throw new Error('Choose a statement file before continuing.')
  }

  for (const progress of [18, 42, 69, 100]) {
    await wait(240)
    onProgress(progress)
  }

  await wait(650)

  return {
    source: 'mock',
    fileName: file.name,
    results: {
      totalTransactions: 128,
      recurringPayments: 7,
      possiblePriceIncreases: 2,
      upcomingDeductions: 5,
    },
  }
}
