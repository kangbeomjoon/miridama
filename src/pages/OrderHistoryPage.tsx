import { useNavigate } from 'react-router'
import { MobileLayout } from '@/components/layout/MobileLayout'
import { OrderCard } from '@/components/shared/OrderCard'

const orders = [
  {
    id: '1',
    store: '봄날의 테이블',
    date: '2024.01.28 · 11:30 픽업',
    items: '된장찌개 정식 x1, 불고기 덮밥 x2',
    price: '30,500원',
    status: '픽업 완료',
  },
  {
    id: '2',
    store: '그린빈 카페',
    date: '2024.01.25 · 14:00 픽업',
    items: '아이스 아메리카노 x2, 크로와상 x1',
    price: '13,500원',
    status: '픽업 완료',
  },
]

export function OrderHistoryPage() {
  const navigate = useNavigate()

  return (
    <MobileLayout>
      {/* Header */}
      <div className="flex h-14 items-center px-6">
        <span className="text-xl font-bold tracking-[-0.3px] text-[var(--text-primary)]">주문내역</span>
      </div>

      {/* Order List */}
      <div className="flex flex-col gap-4 px-6 pt-2">
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            storeName={order.store}
            date={order.date}
            items={order.items}
            price={order.price}
            status={order.status}
            onReorder={() => navigate('/cart')}
          />
        ))}
      </div>
    </MobileLayout>
  )
}
