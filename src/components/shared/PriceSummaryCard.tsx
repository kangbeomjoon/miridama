interface PriceSummaryCardProps {
  title?: string
  rows: { label: string; value: string }[]
  totalLabel: string
  totalValue: string
}

export function PriceSummaryCard({ title, rows, totalLabel, totalValue }: PriceSummaryCardProps) {
  return (
    <div className="flex flex-col gap-[14px] rounded-2xl bg-[var(--bg-surface)] p-[18px] shadow-[0_1px_6px_rgba(26,25,24,0.03)]">
      {title && (
        <span className="text-base font-semibold text-[var(--text-primary)]">{title}</span>
      )}
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between">
          <span className="text-[13px] text-[var(--text-secondary)]">{row.label}</span>
          <span className="text-[13px] font-medium text-[var(--text-primary)]">{row.value}</span>
        </div>
      ))}
      <div className="h-px w-full bg-[var(--border-subtle)]" />
      <div className="flex items-center justify-between">
        <span className="text-[15px] font-semibold text-[var(--text-primary)]">{totalLabel}</span>
        <span className="text-[17px] font-bold text-[var(--accent-primary)]">{totalValue}</span>
      </div>
    </div>
  )
}
