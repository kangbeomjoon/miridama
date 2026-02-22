import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Clock3 } from 'lucide-react'
import { TopBar } from '@/components/shared/TopBar'
import { QuantityControl } from '@/components/shared/QuantityControl'
import { PriceSummaryCard } from '@/components/shared/PriceSummaryCard'
import { BottomActionBar } from '@/components/shared/BottomActionBar'

interface CartItem {
  name: string
  unitPrice: number
  qty: number
}

const initialItems: CartItem[] = [
  { name: '된장찌개 정식', unitPrice: 9500, qty: 1 },
  { name: '불고기 덮밥', unitPrice: 10500, qty: 2 },
]

function formatPrice(n: number) {
  return n.toLocaleString('ko-KR') + '원'
}

export function CartPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState(initialItems)

  const updateQty = (index: number, delta: number) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    )
  }

  const priceRows = items.map((item) => ({
    label: `${item.name} x ${item.qty}`,
    value: formatPrice(item.unitPrice * item.qty),
  }))

  const total = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      <TopBar title="장바구니" />

      {/* Content */}
      <div className="flex flex-1 flex-col gap-5 overflow-auto px-6">
        {/* Pickup Card */}
        <div className="flex items-center gap-[10px] rounded-xl bg-[var(--accent-light)] p-[12px_16px]">
          <Clock3 size={18} className="text-[var(--accent-primary)]" />
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="text-xs font-medium text-[var(--accent-primary)]">픽업 예정 시간</span>
            <span className="text-sm font-semibold text-[#2D6E44]">오늘 11:30 · 봄날의 테이블</span>
          </div>
          <span className="text-xs font-medium text-[var(--accent-primary)]">변경</span>
        </div>

        {/* Order Items */}
        <div className="flex flex-col gap-3">
          <span className="text-base font-semibold text-[var(--text-primary)]">주문 메뉴</span>
          <div className="overflow-hidden rounded-2xl bg-[var(--bg-surface)] shadow-[0_1px_6px_rgba(26,25,24,0.03)]">
            {items.map((item, i) => (
              <div
                key={item.name}
                className={`flex items-center gap-3 p-[16px_18px] ${
                  i < items.length - 1 ? 'border-b border-[var(--border-subtle)]' : ''
                }`}
              >
                <div className="flex flex-1 flex-col gap-1">
                  <span className="text-[15px] font-medium text-[var(--text-primary)]">{item.name}</span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{formatPrice(item.unitPrice)}</span>
                </div>
                <QuantityControl
                  value={item.qty}
                  onIncrease={() => updateQty(i, 1)}
                  onDecrease={() => updateQty(i, -1)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Price Summary */}
        <PriceSummaryCard
          title="결제 금액"
          rows={priceRows}
          totalLabel="총 결제 금액"
          totalValue={formatPrice(total)}
        />
      </div>

      <BottomActionBar
        label={`${formatPrice(total)} 결제하기`}
        onClick={() => navigate('/payment')}
      />
    </div>
  )
}
