import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { SplashPage } from '@/pages/SplashPage'
import { LoginPage } from '@/pages/LoginPage'
import { PhoneSignupPage } from '@/pages/PhoneSignupPage'
import { AuthCallbackPage } from '@/pages/AuthCallbackPage'
import { HomePage } from '@/pages/HomePage'
import { StoreDetailPage } from '@/pages/StoreDetailPage'
import { TimeSlotPage } from '@/pages/TimeSlotPage'
import { CartPage } from '@/pages/CartPage'
import { PaymentPage } from '@/pages/PaymentPage'
import { OrderStatusPage } from '@/pages/OrderStatusPage'
import { OrderHistoryPage } from '@/pages/OrderHistoryPage'
import { MyPage } from '@/pages/MyPage'
import { Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'

function LoadingScreen() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col items-center justify-center bg-[var(--bg-primary)] font-outfit">
      <Loader2 size={32} className="animate-spin text-[var(--accent-primary)]" />
    </div>
  )
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace />
  return children
}

function PublicRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (user) return <Navigate to="/home" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/signup/phone" element={<PublicRoute><PhoneSignupPage /></PublicRoute>} />
      <Route path="/auth/callback" element={<AuthCallbackPage />} />
      <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="/store/:id" element={<ProtectedRoute><StoreDetailPage /></ProtectedRoute>} />
      <Route path="/store/:id/timeslot" element={<ProtectedRoute><TimeSlotPage /></ProtectedRoute>} />
      <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
      <Route path="/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
      <Route path="/order/:id/status" element={<ProtectedRoute><OrderStatusPage /></ProtectedRoute>} />
      <Route path="/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
      <Route path="/mypage" element={<ProtectedRoute><MyPage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
