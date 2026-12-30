import { Link } from 'react-router-dom'
import { LockKeyhole, ShieldCheck } from 'lucide-react'

export function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="grid min-h-screen bg-brand-background lg:grid-cols-[minmax(0,0.82fr)_minmax(520px,1.18fr)]">
      <aside className="relative hidden overflow-hidden bg-brand-primary text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="relative px-12 pt-10">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-white text-brand-primary"><ShieldCheck size={20} /></div>
            <div>
              <div className="text-[15px] font-bold leading-4">MandateShield</div>
              <div className="mt-0.5 text-[9px] font-bold tracking-[0.12em] text-slate-300">STATEMENT ANALYSIS</div>
            </div>
          </Link>
        </div>
        <div className="relative px-12 pb-16">
          <div className="grid h-12 w-12 place-items-center rounded-brand-md border border-white/15 bg-white/10"><LockKeyhole size={21} /></div>
          <blockquote className="mt-7 max-w-md text-[30px] font-bold leading-[1.18] tracking-[-0.025em]">
            Know where every mandate stands before it reaches your account.
          </blockquote>
          <p className="mt-5 max-w-md text-[13px] leading-6 text-slate-300">
            Securely review recurring payments, price changes, and upcoming deductions.
          </p>
        </div>
      </aside>

      <main className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[420px]">
          <Link to="/" className="mb-10 flex items-center gap-2.5 lg:hidden">
            <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={20} /></div>
            <div>
              <div className="text-[15px] font-bold leading-4">MandateShield</div>
              <div className="mt-0.5 text-[9px] font-bold tracking-[0.12em] text-brand-secondary">STATEMENT ANALYSIS</div>
            </div>
          </Link>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-brand-text">{title}</h1>
          <p className="mt-2 text-[13px] leading-6 text-brand-secondary">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </main>
    </div>
  )
}
