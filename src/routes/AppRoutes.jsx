import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

const LandingPage = lazy(() => import('../pages/LandingPage').then((module) => ({ default: module.LandingPage })))
const LoginPage = lazy(() => import('../pages/auth/LoginPage').then((module) => ({ default: module.LoginPage })))
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage').then((module) => ({ default: module.RegisterPage })))
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const TransactionsPage = lazy(() => import('../pages/transactions/TransactionsPage').then((module) => ({ default: module.TransactionsPage })))
const UploadPage = lazy(() => import('../pages/upload/UploadPage').then((module) => ({ default: module.UploadPage })))
const SubscriptionsPage = lazy(() => import('../pages/subscriptions/SubscriptionsPage').then((module) => ({ default: module.SubscriptionsPage })))
const UpcomingPaymentsPage = lazy(() => import('../pages/upcoming/UpcomingPaymentsPage').then((module) => ({ default: module.UpcomingPaymentsPage })))
const RiskAnalysisPage = lazy(() => import('../pages/risk-analysis/RiskAnalysisPage').then((module) => ({ default: module.RiskAnalysisPage })))
const SettingsPage = lazy(() => import('../pages/settings/SettingsPage').then((module) => ({ default: module.SettingsPage })))

export function AppRoutes() {
  return (
    <Suspense fallback={<div role="status" className="grid min-h-screen place-items-center bg-brand-background text-[12px] text-brand-secondary">Loading MandateShield…</div>}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="/upcoming" element={<UpcomingPaymentsPage />} />
        <Route path="/risk-analysis" element={<RiskAnalysisPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
