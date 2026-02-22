import { StatusBadge } from './StatusBadge'

interface OrderCardProps {
  storeName: string
  date: string
  items: string
  price: string
  status: string
  onReorder: () => void
}

export function OrderCard({ storeName, date, items, price, status, onReorder }: OrderCardProps) {
  return (
    <div className="flex flex-col gap-[14px] rounded-2xl bg-[var(--bg-surface)] p-[18px] shadow-[0_1px_6px_rgba(26,25,24,0.03)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-[15px] font-semibold text-[var(--text-primary)]">{storeName}</span>
          <span className="text-xs text-[var(--text-tertiary)]">{date}</span>
        </div>
        <StatusBadge text={status} bgColor="var(--accent-light)" textColor="var(--accent-primary)" variant="pill" />
      </div>

      <div className="h-px w-full bg-[var(--border-subtle)]" />

      <span className="text-[13px] text-[var(--text-secondary)]">{items}</span>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-[15px] font-bold text-[var(--text-primary)]">{price}</span>
        <button
          onClick={onReorder}
          className="flex h-9 items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4"
        >
          <span className="text-[13px] font-semibold text-white">재주문</span>
        </button>
      </div>
    </div>
  )
}
