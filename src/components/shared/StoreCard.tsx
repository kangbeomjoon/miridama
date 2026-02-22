import { Star } from 'lucide-react'
import { StatusBadge } from './StatusBadge'

interface StoreCardProps {
  id: string
  name: string
  category: string
  distance: string
  rating: string
  reviews: string
  badge: string
  badgeColor: string
  badgeTextColor: string
  imageUrl?: string
  imageBgColor?: string
  onClick: () => void
}

export function StoreCard({
  name,
  category,
  distance,
  rating,
  reviews,
  badge,
  badgeColor,
  badgeTextColor,
  imageUrl,
  imageBgColor,
  onClick,
}: StoreCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex overflow-hidden rounded-2xl bg-[var(--bg-surface)] text-left shadow-[0_2px_12px_rgba(26,25,24,0.03)]"
    >
      <div
        className="h-[110px] w-[110px] flex-shrink-0"
        style={{ backgroundColor: imageBgColor }}
      >
        {imageUrl && (
          <img src={imageUrl} alt={name} className="h-full w-full object-cover" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-[14px_16px]">
        <span className="text-[15px] font-semibold text-[var(--text-primary)]">{name}</span>
        <span className="text-xs text-[var(--text-secondary)]">
          {category} · {distance}
        </span>
        <div className="flex items-center gap-1">
          <Star size={14} className="text-[#D4A64A]" />
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {rating} ({reviews})
          </span>
        </div>
        <StatusBadge text={badge} bgColor={badgeColor} textColor={badgeTextColor} />
      </div>
    </button>
  )
}
