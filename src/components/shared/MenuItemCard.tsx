interface MenuItemCardProps {
  name: string
  description: string
  price: string
  imageUrl: string
  showDivider?: boolean
}

export function MenuItemCard({ name, description, price, imageUrl, showDivider = false }: MenuItemCardProps) {
  return (
    <div
      className={`flex items-center gap-[14px] py-4 ${
        showDivider ? 'border-b border-[var(--border-subtle)]' : ''
      }`}
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <span className="text-[15px] font-semibold text-[var(--text-primary)]">{name}</span>
        <span className="text-xs text-[var(--text-secondary)]">{description}</span>
        <span className="text-sm font-semibold text-[var(--text-primary)]">{price}</span>
      </div>
      <img src={imageUrl} alt={name} className="h-20 w-20 flex-shrink-0 rounded-xl object-cover" />
    </div>
  )
}
