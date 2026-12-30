export const supportCategories = [
  { value: 'general', label: 'General question' },
  { value: 'account', label: 'Account access or profile' },
  { value: 'statements', label: 'Statement files' },
  { value: 'payments', label: 'Recurring payments or alerts' },
  { value: 'privacy', label: 'Privacy and data' },
  { value: 'technical', label: 'Technical problem' },
  { value: 'feedback', label: 'Product feedback' },
]

export const helpFaqs = [
  {
    id: 'bank-connection',
    question: 'Does MandateShield connect directly to my bank?',
    answer: 'No. MandateShield is designed around statement uploads. This prototype has no live bank connection, account aggregator, or access to your bank credentials.',
  },
  {
    id: 'statement-formats',
    question: 'Which statement formats can I use?',
    answer: 'The Financial Data settings demo accepts PDF, CSV, and XLSX file metadata. The separate statement-analysis demo currently accepts PDF and CSV. Neither flow reads statement contents or analyzes real transactions.',
  },
  {
    id: 'statement-privacy',
    question: 'Are my statement files uploaded or stored?',
    answer: 'No. The prototype checks file name, extension, and size locally. It does not read or send file contents to a server. Statement rows shown in Settings are illustrative metadata.',
  },
  {
    id: 'alerts',
    question: 'Are risk and payment alerts live?',
    answer: 'No. Dashboard, risk, and upcoming-payment information is mock data. Alert preferences are local settings only; they do not monitor a live account, block payments, or cancel mandates.',
  },
  {
    id: 'price-changes',
    question: 'How should I interpret a possible price change?',
    answer: 'A price-change indicator is a prompt to review payment evidence, not a confirmed error or fraud finding. In this prototype, the displayed examples are illustrative.',
  },
  {
    id: 'data-export',
    question: 'Can I request or download all of my account data?',
    answer: 'The current demo can prepare a local summary of available profile and preference values. A complete account export or server-side request is not available until backend support is connected.',
  },
  {
    id: 'support-request',
    question: 'Will a support request reach the MandateShield team?',
    answer: 'Not yet. The form validates your message and shows a demo confirmation in this browser. It does not send an email, create a support ticket, or transmit your information.',
  },
  {
    id: 'language-currency',
    question: 'Do language and currency preferences change every screen?',
    answer: 'Those preferences are saved locally. Translation, currency conversion, and consistent date/time formatting are not connected across the existing screens yet.',
  },
]
