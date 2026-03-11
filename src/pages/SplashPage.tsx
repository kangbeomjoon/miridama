import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { Utensils } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export function SplashPage() {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (loading) return
    const target = user ? '/home' : '/login'
    const timer = setTimeout(() => navigate(target, { replace: true }), 2000)
    return () => clearTimeout(timer)
  }, [navigate, user, loading])

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col items-center justify-center gap-4 bg-[var(--accent-primary)] font-outfit">
      <div className="flex h-20 w-20 items-center justify-center rounded-[20px] bg-white">
        <Utensils size={40} className="text-[var(--accent-primary)]" />
      </div>
      <span className="text-[32px] font-bold tracking-[-1px] text-white">미리담아</span>
      <span className="text-sm font-medium text-white/80">미리 주문하고, 바로 픽업하세요</span>
    </div>
  )
}
