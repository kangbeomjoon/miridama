import { useNavigate } from 'react-router'
import { ArrowLeft } from 'lucide-react'

interface TopBarProps {
  title?: string
  onBack?: () => void
}

export function TopBar({ title, onBack }: TopBarProps) {
  const navigate = useNavigate()

  return (
    <div className="flex h-14 items-center gap-3 px-4">
      <button onClick={onBack ?? (() => navigate(-1))}>
        <ArrowLeft size={24} className="text-[var(--text-primary)]" />
      </button>
      {title && (
        <span className="text-[17px] font-semibold text-[var(--text-primary)]">{title}</span>
      )}
    </div>
  )
}
