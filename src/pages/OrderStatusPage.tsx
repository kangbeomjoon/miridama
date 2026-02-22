import { ChefHat, Check, Flame, PackageCheck, Phone } from 'lucide-react'
import { TopBar } from '@/components/shared/TopBar'
import { PriceSummaryCard } from '@/components/shared/PriceSummaryCard'

const steps = [
  { icon: Check, label: '주문접수', color: 'var(--accent-primary)', bg: 'var(--accent-primary)', done: true },
  { icon: Flame, label: '조리중', color: '#E8860C', bg: '#E8860C', active: true },
  { icon: PackageCheck, label: '픽업완료', color: 'var(--text-tertiary)', bg: 'transparent', pending: true },
]

const detailRows = [
  { label: '주문번호', value: '#2024-0128' },
  { label: '매장', value: '봄날의 테이블' },
  { label: '픽업 시간', value: '오늘 11:30' },
  { label: '주문 메뉴', value: '된장찌개 정식 외 1건' },
]

export function OrderStatusPage() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      <TopBar title="주문 상태" />

      {/* Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto px-6 pt-2">
        {/* Status Card */}
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-[var(--bg-surface)] p-[24px_20px] shadow-[0_2px_12px_rgba(26,25,24,0.03)]">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#FFF3E0]">
            <ChefHat size={36} className="text-[#E8860C]" />
          </div>
          <span className="text-[22px] font-bold tracking-[-0.3px] text-[var(--text-primary)]">조리 중이에요</span>
          <span className="text-[13px] text-[var(--text-secondary)]">맛있게 준비하고 있어요! 조금만 기다려주세요.</span>

          {/* Progress */}
          <div className="flex w-full items-center">
            {steps.map((step, i) => (
              <div key={step.label} className="flex flex-1 items-center">
                <div className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      step.pending ? 'border-2 border-[var(--border-subtle)]' : ''
                    }`}
                    style={{ backgroundColor: step.pending ? 'transparent' : step.bg }}
                  >
                    <step.icon size={16} style={{ color: step.pending ? step.color : '#FFFFFF' }} />
                  </div>
                  <span
                    className={`text-[11px] ${step.pending ? 'font-medium' : 'font-semibold'}`}
                    style={{ color: step.color }}
                  >
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="h-0.5 flex-1"
                    style={{
                      backgroundColor: i === 0 ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Order Details */}
        <PriceSummaryCard
          title="주문 정보"
          rows={detailRows}
          totalLabel="결제 금액"
          totalValue="30,500원"
        />

        {/* Call Button */}
        <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <Phone size={18} className="text-[var(--accent-primary)]" />
          <span className="text-sm font-medium text-[var(--text-primary)]">매장에 전화하기</span>
        </button>
      </div>
    </div>
  )
}
