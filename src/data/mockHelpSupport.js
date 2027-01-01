export const helpFaqs = [
  {
    id: 'bank-connection',
    question: 'Does MandateShield connect directly to my bank?',
    answer: 'No. MandateShield is designed around statement uploads. This prototype has no live bank connection, account aggregator, or access to your bank credentials.',
  },
  {
    id: 'statement-formats',
    question: 'Which statement formats can I use?',
    answer: 'Both file-selection flows accept PDF and CSV only. They validate file type and size but do not read statement contents or analyze real transactions.',
  },
  {
    id: 'statement-privacy',
    question: 'Are my statement files uploaded or stored?',
    answer: 'No. The prototype checks file name, extension, and size locally. It does not read or send file contents to a server. Statement rows shown in Settings are illustrative metadata.',
  },
  {
    id: 'alerts',
    question: 'Are risk and payment alerts live?',
    answer: 'No. Dashboard, risk, and upcoming-payment information is historical mock data. The demo does not monitor a live account, deliver notifications, block payments, or cancel mandates.',
  },
  {
    id: 'price-changes',
    question: 'How should I interpret a possible price change?',
    answer: 'A price-change indicator is a prompt to review payment evidence, not a confirmed error or fraud finding. In this prototype, the displayed examples are illustrative.',
  },
  {
    id: 'data-export',
    question: 'Can I request or download all of my account data?',
    answer: 'The current demo can download a local summary of available profile fields, dashboard range, and statement metadata. A complete account export is not available without a backend.',
  },
  {
    id: 'support-request',
    question: 'Will a support request reach the MandateShield team?',
    answer: 'No support inbox or contact action is connected in this prototype.',
  },
]
