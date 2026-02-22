import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { SplashPage } from '@/pages/SplashPage'
import { LoginPage } from '@/pages/LoginPage'
import { PhoneSignupPage } from '@/pages/PhoneSignupPage'
import { HomePage } from '@/pages/HomePage'
import { StoreDetailPage } from '@/pages/StoreDetailPage'
import { TimeSlotPage } from '@/pages/TimeSlotPage'
import { CartPage } from '@/pages/CartPage'
import { PaymentPage } from '@/pages/PaymentPage'
import { OrderStatusPage } from '@/pages/OrderStatusPage'
import { OrderHistoryPage } from '@/pages/OrderHistoryPage'
import { MyPage } from '@/pages/MyPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup/phone" element={<PhoneSignupPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/store/:id" element={<StoreDetailPage />} />
        <Route path="/store/:id/timeslot" element={<TimeSlotPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/order/:id/status" element={<OrderStatusPage />} />
        <Route path="/orders" element={<OrderHistoryPage />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
