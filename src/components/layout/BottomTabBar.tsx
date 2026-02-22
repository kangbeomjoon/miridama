import { Home, Search, Receipt, User } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router'

const tabs = [
  { icon: Home, label: '홈', path: '/home' },
  { icon: Search, label: '탐색', path: '/explore' },
  { icon: Receipt, label: '주문내역', path: '/orders' },
  { icon: User, label: '마이', path: '/mypage' },
] as const

export function BottomTabBar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="flex items-center justify-around bg-[var(--bg-surface)] px-0 pt-3 pb-[34px] shadow-[0_-1px_8px_rgba(26,25,24,0.03)]">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex flex-1 flex-col items-center gap-1 font-outfit"
          >
            <tab.icon
              size={22}
              className={isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--tab-inactive)]'}
            />
            <span
              className={`text-[10px] ${
                isActive
                  ? 'font-semibold text-[var(--accent-primary)]'
                  : 'font-medium text-[var(--tab-inactive)]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
