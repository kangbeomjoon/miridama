import { useNavigate, useParams } from 'react-router'
import { ArrowLeft, Phone, Star, Clock3, ShoppingBag } from 'lucide-react'
import { MenuItemCard } from '@/components/shared/MenuItemCard'

const storeData: Record<string, {
  name: string
  category: string
  distance: string
  rating: string
  description: string
  hours: string
  heroImg: string
  menuTabs: string[]
  menuItems: { name: string; desc: string; price: string; img: string }[]
}> = {
  '1': {
    name: '봄날의 테이블',
    category: '한식',
    distance: '350m',
    rating: '4.8',
    description: '정성 가득한 한식 한 상을 준비합니다. 신선한 재료로 매일 정성껏 조리합니다.',
    hours: '영업 중 · 10:00 - 21:00',
    heroImg: 'https://images.unsplash.com/photo-1573470571068-f6fdbd4f2954?w=400&h=220&fit=crop',
    menuTabs: ['인기메뉴', '밥류', '면류', '사이드', '음료'],
    menuItems: [
      {
        name: '된장찌개 정식',
        desc: '구수한 된장찌개와 밥, 반찬 세트',
        price: '9,500원',
        img: 'https://images.unsplash.com/photo-1761545832843-f551732204fb?w=160&h=160&fit=crop',
      },
      {
        name: '불고기 덮밥',
        desc: '달콤한 간장 불고기와 야채 토핑',
        price: '10,500원',
        img: 'https://images.unsplash.com/photo-1759418661781-2b37f26c4573?w=160&h=160&fit=crop',
      },
      {
        name: '비빔밥',
        desc: '신선한 야채와 고추장 비빔밥',
        price: '8,500원',
        img: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=160&h=160&fit=crop',
      },
    ],
  },
  '2': {
    name: '그린빈 카페',
    category: '카페',
    distance: '120m',
    rating: '4.6',
    description: '직접 로스팅한 스페셜티 원두로 한 잔 한 잔 정성껏 내립니다.',
    hours: '영업 중 · 08:00 - 22:00',
    heroImg: 'https://images.unsplash.com/photo-1762759785153-26950fbc30aa?w=400&h=220&fit=crop',
    menuTabs: ['인기메뉴', '커피', '논커피', '디저트', '스무디'],
    menuItems: [
      {
        name: '아이스 아메리카노',
        desc: '깔끔하고 깊은 에스프레소의 풍미',
        price: '4,500원',
        img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=160&h=160&fit=crop',
      },
      {
        name: '카페 라떼',
        desc: '부드러운 우유와 에스프레소의 조화',
        price: '5,000원',
        img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=160&h=160&fit=crop',
      },
      {
        name: '크로와상',
        desc: '겉은 바삭하고 속은 부드러운 버터 크로와상',
        price: '4,500원',
        img: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=160&h=160&fit=crop',
      },
    ],
  },
}

export function StoreDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const store = storeData[id ?? '1'] ?? storeData['1']

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      {/* Hero Image */}
      <div className="relative h-[220px] w-full flex-shrink-0">
        <img
          src={store.heroImg}
          alt={store.name}
          className="h-full w-full object-cover"
        />
        <button
          onClick={() => navigate(-1)}
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
        >
          <ArrowLeft size={20} className="text-[var(--text-primary)]" />
        </button>
      </div>

      {/* Store Info Card */}
      <div className="flex flex-col gap-3 bg-[var(--bg-surface)] px-6 py-5">
        <div className="flex items-center justify-between">
          <span className="text-[22px] font-bold tracking-[-0.3px] text-[var(--text-primary)]">{store.name}</span>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-light)]">
            <Phone size={18} className="text-[var(--accent-primary)]" />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-[#D4A64A]" />
            <span className="text-[13px] font-semibold text-[var(--text-primary)]">{store.rating}</span>
          </div>
          <span className="text-[13px] text-[var(--text-tertiary)]">·</span>
          <span className="text-[13px] text-[var(--text-secondary)]">{store.category}</span>
          <span className="text-[13px] text-[var(--text-tertiary)]">·</span>
          <span className="text-[13px] text-[var(--text-secondary)]">{store.distance}</span>
        </div>
        <p className="text-[13px] leading-[1.5] text-[var(--text-secondary)]">
          {store.description}
        </p>
        <div className="flex items-center gap-1.5">
          <Clock3 size={14} className="text-[var(--accent-primary)]" />
          <span className="text-[13px] font-medium text-[var(--accent-primary)]">{store.hours}</span>
        </div>
        <button
          onClick={() => navigate(`/store/${id}/timeslot`)}
          className="flex h-[52px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)]"
        >
          <ShoppingBag size={18} className="text-white" />
          <span className="text-[15px] font-semibold text-white">주문하기</span>
        </button>
      </div>

      {/* Menu Section */}
      <div className="flex flex-1 flex-col pt-4">
        {/* Menu Tabs */}
        <div className="flex gap-5 px-6">
          {store.menuTabs.map((tab, i) => (
            <div key={tab} className={i === 0 ? 'flex flex-col gap-2' : ''}>
              <span
                className={`text-sm ${
                  i === 0
                    ? 'font-semibold text-[var(--text-primary)]'
                    : 'font-medium text-[var(--text-tertiary)]'
                }`}
              >
                {tab}
              </span>
              {i === 0 && <div className="h-0.5 w-full bg-[var(--accent-primary)]" />}
            </div>
          ))}
        </div>
        <div className="h-px w-full bg-[var(--border-subtle)]" />

        {/* Menu List */}
        <div className="flex flex-col px-6">
          {store.menuItems.map((item, i) => (
            <MenuItemCard
              key={item.name}
              name={item.name}
              description={item.desc}
              price={item.price}
              imageUrl={item.img}
              showDivider={i < store.menuItems.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
