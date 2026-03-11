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
  LogOut,
} from 'lucide-react'
import { MobileLayout } from '@/components/layout/MobileLayout'
import { useAuth } from '@/contexts/AuthContext'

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

function getDisplayName(user: ReturnType<typeof useAuth>['user']): string {
  if (!user) return '사용자'
  const meta = user.user_metadata
  return meta?.full_name || meta?.name || meta?.nickname || user.email?.split('@')[0] || '사용자'
}

function getDisplayContact(user: ReturnType<typeof useAuth>['user']): string {
  if (!user) return ''
  if (user.phone) return user.phone.replace('+82', '0').replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
  return user.email || ''
}

export function MyPage() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  async function handleLogout() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-6 py-4">
        <span className="text-xl font-bold tracking-[-0.3px] text-[var(--text-primary)]">마이페이지</span>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-[14px] px-6 py-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-light)]">
          {user?.user_metadata?.avatar_url ? (
            <img
              src={user.user_metadata.avatar_url}
              alt=""
              className="h-14 w-14 rounded-full object-cover"
            />
          ) : (
            <User size={28} className="text-[var(--accent-primary)]" />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1">
          <span className="text-lg font-semibold text-[var(--text-primary)]">{getDisplayName(user)}</span>
          <span className="text-[13px] text-[var(--text-secondary)]">{getDisplayContact(user)}</span>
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

      <div className="h-2 w-full bg-[var(--bg-muted)]" />

      {/* Logout */}
      <div className="py-2">
        <button
          onClick={handleLogout}
          className="flex h-[52px] w-full items-center gap-[14px] px-6"
        >
          <LogOut size={20} className="text-[var(--status-negative)]" />
          <span className="flex-1 text-left text-[15px] font-medium text-[var(--status-negative)]">로그아웃</span>
        </button>
      </div>
    </MobileLayout>
  )
}
