import { useNavigate } from 'react-router'
import {
  User,
  ChevronRight,
  Receipt,
  Heart,
  CreditCard,
  Bell,
  MessageSquare,
  Settings,
  Info,
} from 'lucide-react'
import { MobileLayout } from '@/components/layout/MobileLayout'

const menuItems1 = [
  { icon: Receipt, label: '주문 내역', path: '/orders' },
  { icon: Heart, label: '찜한 매장' },
  { icon: CreditCard, label: '결제 수단 관리' },
  { icon: Bell, label: '알림 설정' },
]

const menuItems2 = [
  { icon: MessageSquare, label: '고객센터' },
  { icon: Settings, label: '설정' },
  { icon: Info, label: '앱 정보' },
]

export function MyPage() {
  const navigate = useNavigate()

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-6 py-4">
        <span className="text-xl font-bold tracking-[-0.3px] text-[var(--text-primary)]">마이페이지</span>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-[14px] px-6 py-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-light)]">
          <User size={28} className="text-[var(--accent-primary)]" />
        </div>
        <div className="flex flex-1 flex-col gap-1">
          <span className="text-lg font-semibold text-[var(--text-primary)]">김미리</span>
          <span className="text-[13px] text-[var(--text-secondary)]">010-1234-5678</span>
        </div>
        <ChevronRight size={20} className="text-[var(--text-tertiary)]" />
      </div>

      <div className="h-2 w-full bg-[var(--bg-muted)]" />

      {/* Menu List 1 */}
      <div className="py-2">
        {menuItems1.map((item) => (
          <button
            key={item.label}
            onClick={() => item.path && navigate(item.path)}
            className="flex h-[52px] w-full items-center gap-[14px] px-6"
          >
            <item.icon size={20} className="text-[var(--text-secondary)]" />
            <span className="flex-1 text-left text-[15px] font-medium text-[var(--text-primary)]">{item.label}</span>
            <ChevronRight size={18} className="text-[var(--text-tertiary)]" />
          </button>
        ))}
      </div>

      <div className="h-2 w-full bg-[var(--bg-muted)]" />

      {/* Menu List 2 */}
      <div className="py-2">
        {menuItems2.map((item) => (
          <button
            key={item.label}
            className="flex h-[52px] w-full items-center gap-[14px] px-6"
          >
            <item.icon size={20} className="text-[var(--text-secondary)]" />
            <span className="flex-1 text-left text-[15px] font-medium text-[var(--text-primary)]">{item.label}</span>
            <ChevronRight size={18} className="text-[var(--text-tertiary)]" />
          </button>
        ))}
      </div>
    </MobileLayout>
  )
}
