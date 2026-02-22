import { useNavigate } from 'react-router'
import { MapPin, ChevronDown, Bell, Search, Coffee, Beef, UtensilsCrossed, Soup, Fish } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { MobileLayout } from '@/components/layout/MobileLayout'
import { StoreCard } from '@/components/shared/StoreCard'

const categories: { label: string; bgColor: string; icon: LucideIcon; iconColor: string }[] = [
  { label: '카페', bgColor: 'var(--accent-light)', icon: Coffee, iconColor: 'var(--accent-primary)' },
  { label: '한식', bgColor: '#FFF3E0', icon: Beef, iconColor: '#E8860C' },
  { label: '양식', bgColor: '#FEF3F2', icon: UtensilsCrossed, iconColor: '#D08068' },
  { label: '중식', bgColor: '#F3E8FF', icon: Soup, iconColor: '#7C3AED' },
  { label: '일식', bgColor: '#EFF6FF', icon: Fish, iconColor: '#2563EB' },
]

const stores = [
  {
    id: '1',
    name: '봄날의 테이블',
    category: '한식',
    distance: '350m',
    rating: '4.8',
    reviews: '128',
    badge: '바로 픽업 가능',
    badgeColor: 'var(--accent-light)',
    badgeTextColor: 'var(--accent-primary)',
    imageBgColor: '#E8E7E5',
  },
  {
    id: '2',
    name: '그린빈 카페',
    category: '카페',
    distance: '120m',
    rating: '4.6',
    reviews: '87',
    badge: '15분 후 픽업',
    badgeColor: '#FFF3E0',
    badgeTextColor: '#E8860C',
    imageBgColor: '#D4CFC8',
    imageUrl: 'https://images.unsplash.com/photo-1762759785153-26950fbc30aa?w=200&h=200&fit=crop',
  },
]

export function HomePage() {
  const navigate = useNavigate()

  return (
    <MobileLayout>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-1">
          <MapPin size={18} className="text-[var(--accent-primary)]" />
          <span className="text-base font-semibold text-[var(--text-primary)]">강남역 근처</span>
          <ChevronDown size={16} className="text-[var(--text-secondary)]" />
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-surface)] shadow-[0_1px_6px_rgba(26,25,24,0.03)]">
          <Bell size={18} className="text-[var(--text-secondary)]" />
        </button>
      </div>

      {/* Search */}
      <div className="px-6 pb-4">
        <div className="flex h-12 items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4">
          <Search size={18} className="text-[var(--text-tertiary)]" />
          <span className="text-sm text-[var(--text-tertiary)]">매장이나 메뉴를 검색하세요</span>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 px-6">
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <div key={cat.label} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className="flex h-[52px] w-[52px] items-center justify-center rounded-full"
                style={{ backgroundColor: cat.bgColor }}
              >
                <Icon size={24} style={{ color: cat.iconColor }} />
              </div>
              <span className="text-xs font-medium text-[var(--text-secondary)]">{cat.label}</span>
            </div>
          )
        })}
      </div>

      {/* Nearby Stores */}
      <div className="flex flex-col gap-4 px-6 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold tracking-[-0.2px] text-[var(--text-primary)]">내 근처 매장</span>
          <span className="text-[13px] font-medium text-[var(--accent-primary)]">더보기</span>
        </div>

        {stores.map((store) => (
          <StoreCard
            key={store.id}
            {...store}
            onClick={() => navigate(`/store/${store.id}`)}
          />
        ))}
      </div>
    </MobileLayout>
  )
}
