import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Download, ShieldCheck } from 'lucide-react'
import { Badge, Button, Card } from '../../components/ui'
import { recentTransactions } from '../../data/mockDashboard'
import { exportTransactionsCsv } from '../../services/transactionExport'

const currency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export function TransactionsPage() {
  return (
    <div className="dashboard-page min-h-screen bg-brand-background">
      <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-brand-border bg-white px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-[13px] font-bold text-brand-text">
          <span className="grid h-8 w-8 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={17} /></span>
          <span>MandateShield</span>
        </Link>
        <Link to="/dashboard" className="flex items-center gap-2 text-[12px] font-semibold text-brand-secondary hover:text-brand-primary">
          <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to dashboard</span><span className="sm:hidden">Dashboard</span>
        </Link>
      </header>

      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Account activity</p>
            <h1 className="mt-1.5 text-[25px] font-bold tracking-[-0.03em] text-brand-text sm:text-[29px]">Transactions</h1>
            <p className="mt-1.5 text-[12px] text-brand-secondary">Historical sample records from June 2026—not live account activity.</p>
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={exportTransactionsCsv}>
            <Download size={14} /> Export transactions
          </Button>
        </div>

        <Card className="mt-6 overflow-hidden">
          <div className="border-b border-brand-border px-4 py-4 sm:px-5">
            <h2 className="text-[13px] font-bold">Recent transactions</h2>
            <p className="mt-1 text-[10px] text-brand-secondary">{recentTransactions.length} transactions shown · Historical sample</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead>
                <tr className="h-10 border-b border-[#F1F3F5] text-[9px] font-bold uppercase tracking-[0.06em] text-slate-400">
                  <th scope="col" className="px-4 sm:px-5">Merchant</th>
                  <th scope="col" className="px-3">Date</th>
                  <th scope="col" className="px-3">Category</th>
                  <th scope="col" className="px-3">Status</th>
                  <th scope="col" className="px-4 text-right sm:px-5">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F3F5]">
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id} className="h-[58px] hover:bg-[#FAFBFC]">
                    <td className="px-4 sm:px-5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#EEF3F8] text-[9px] font-bold text-brand-primary">
                          {transaction.merchant.split(' ').map((word) => word[0]).slice(0, 2).join('')}
                        </span>
                        <span className="text-[11px] font-bold">{transaction.merchant}</span>
                      </div>
                    </td>
                    <td className="px-3 text-[10px] text-brand-secondary">{transaction.date}</td>
                    <td className="px-3"><Badge variant="neutral">{transaction.category}</Badge></td>
                    <td className="px-3"><Badge variant="success">{transaction.status}</Badge></td>
                    <td className="px-4 text-right text-[11px] font-bold sm:px-5">{currency(transaction.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-border bg-[#FAFBFC] px-4 py-3 sm:px-5">
            <span className="text-[10px] text-brand-secondary">Illustrative, statement-derived mock data.</span>
            <Link to="/subscriptions" className="flex items-center gap-1 text-[10px] font-bold text-brand-primary">
              Review subscriptions <ArrowRight size={12} />
            </Link>
          </div>
        </Card>

        <footer className="mt-6 flex items-center justify-between border-t border-brand-border py-5 text-[9px] text-brand-secondary">
          <span>No live bank connection.</span>
          <span>Transactions are sample data for this demo.</span>
        </footer>
      </main>
    </div>
  )
}
