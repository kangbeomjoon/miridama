import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface BottomActionBarProps {
  label: string
  onClick: () => void
  icon?: LucideIcon
  subtitle?: ReactNode
}

export function BottomActionBar({ label, onClick, icon: Icon, subtitle }: BottomActionBarProps) {
  return (
    <div className="flex-shrink-0 bg-[var(--bg-surface)] px-6 pt-3 pb-[34px] shadow-[0_-1px_8px_rgba(26,25,24,0.03)]">
      {subtitle && (
        <div className="flex items-center justify-center gap-1.5 pb-[10px]">
          {subtitle}
        </div>
      )}
      <button
        onClick={onClick}
        className="flex h-[52px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)]"
      >
        {Icon && <Icon size={18} className="text-white" />}
        <span className="text-[15px] font-semibold text-white">{label}</span>
      </button>
    </div>
  )
}
