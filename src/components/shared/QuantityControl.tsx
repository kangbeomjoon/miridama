import { Minus, Plus } from 'lucide-react'

interface QuantityControlProps {
  value: number
  onIncrease: () => void
  onDecrease: () => void
}

export function QuantityControl({ value, onIncrease, onDecrease }: QuantityControlProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onDecrease}
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--bg-muted)]"
      >
        <Minus size={14} className="text-[var(--text-secondary)]" />
      </button>
      <span className="text-sm font-semibold text-[var(--text-primary)]">{value}</span>
      <button
        onClick={onIncrease}
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-primary)]"
      >
        <Plus size={14} className="text-white" />
      </button>
    </div>
  )
}
