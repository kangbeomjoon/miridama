import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CreditCard, Smartphone, Wallet, Lock } from 'lucide-react'
import { TopBar } from '@/components/shared/TopBar'
import { PriceSummaryCard } from '@/components/shared/PriceSummaryCard'
import { BottomActionBar } from '@/components/shared/BottomActionBar'

const summaryRows = [
  { label: '매장', value: '봄날의 테이블' },
  { label: '픽업 시간', value: '오늘 11:30' },
  { label: '메뉴', value: '된장찌개 정식 외 1건' },
]

const paymentMethods = [
  { icon: CreditCard, label: '신용/체크카드' },
  { icon: Smartphone, label: '카카오페이' },
  { icon: Wallet, label: '네이버페이' },
]

export function PaymentPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(0)

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      <TopBar title="결제하기" />

      {/* Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto px-6 pt-2">
        {/* Order Summary */}
        <PriceSummaryCard
          title="주문 요약"
          rows={summaryRows}
          totalLabel="결제 금액"
          totalValue="30,500원"
        />

        {/* Payment Methods */}
        <div className="flex flex-col gap-3">
          <span className="text-base font-semibold text-[var(--text-primary)]">결제 수단</span>
          <div className="overflow-hidden rounded-2xl bg-[var(--bg-surface)] shadow-[0_1px_6px_rgba(26,25,24,0.03)]">
            {paymentMethods.map((method, i) => (
              <button
                key={method.label}
                onClick={() => setSelected(i)}
                className={`flex w-full items-center gap-3 p-[16px_18px] ${
                  i < paymentMethods.length - 1 ? 'border-b border-[var(--border-subtle)]' : ''
                }`}
              >
                <div
                  className={`flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 ${
                    selected === i
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]'
                      : 'border-[var(--border-strong)]'
                  }`}
                >
                  {selected === i && <div className="h-[10px] w-[10px] rounded-full bg-white" />}
                </div>
                <method.icon
                  size={20}
                  className={selected === i ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}
                />
                <span
                  className={`text-sm font-medium ${
                    selected === i ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {method.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomActionBar
        label="30,500원 결제하기"
        onClick={() => navigate('/order/1/status')}
        icon={Lock}
      />
    </div>
  )
}
