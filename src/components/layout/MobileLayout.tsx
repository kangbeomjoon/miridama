import type { ReactNode } from 'react'
import { BottomTabBar } from './BottomTabBar'

interface MobileLayoutProps {
  children: ReactNode
}

export function MobileLayout({ children }: MobileLayoutProps) {
  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      <div className="flex-1 overflow-auto">{children}</div>
      <BottomTabBar />
    </div>
  )
}
