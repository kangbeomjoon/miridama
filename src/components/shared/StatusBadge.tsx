interface StatusBadgeProps {
  text: string
  bgColor: string
  textColor: string
  variant?: 'rounded' | 'pill'
}

export function StatusBadge({ text, bgColor, textColor, variant = 'rounded' }: StatusBadgeProps) {
  return (
    <div
      className={`w-fit px-2 py-1 ${variant === 'pill' ? 'rounded-full px-[10px]' : 'rounded-md'}`}
      style={{ backgroundColor: bgColor }}
    >
      <span className="text-[11px] font-semibold" style={{ color: textColor }}>
        {text}
      </span>
    </div>
  )
}
