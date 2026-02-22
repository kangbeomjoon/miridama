import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Store, Clock3 } from 'lucide-react'
import { TopBar } from '@/components/shared/TopBar'
import { BottomActionBar } from '@/components/shared/BottomActionBar'

const arrivalChips = ['5분', '10분', '15분', '20분']

interface TimeSlot {
  time: string
  avail: string
  color: string
  disabled?: boolean
}

const timeSlots: TimeSlot[][] = [
  [
    { time: '11:00', avail: '3자리 남음', color: 'var(--accent-primary)' },
    { time: '11:30', avail: '5자리 남음', color: 'var(--accent-primary)' },
    { time: '12:00', avail: '2자리 남음', color: 'var(--status-negative)' },
  ],
  [
    { time: '12:30', avail: '4자리 남음', color: 'var(--accent-primary)' },
    { time: '13:00', avail: '마감', color: 'var(--text-tertiary)', disabled: true },
    { time: '13:30', avail: '6자리 남음', color: 'var(--accent-primary)' },
  ],
]

export function TimeSlotPage() {
  const navigate = useNavigate()
  const [selectedArrival, setSelectedArrival] = useState(0)
  const [selectedSlot, setSelectedSlot] = useState('11:30')

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      <TopBar title="방문 시간 선택" />

      {/* Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto px-6 pt-2">
        {/* Store Info */}
        <div className="flex items-center gap-3 rounded-xl bg-[var(--bg-surface)] p-[14px_16px] shadow-[0_1px_6px_rgba(26,25,24,0.03)]">
          <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--accent-light)]">
            <Store size={20} className="text-[var(--accent-primary)]" />
          </div>
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="text-[15px] font-semibold text-[var(--text-primary)]">봄날의 테이블</span>
            <span className="text-xs text-[var(--text-secondary)]">서울 강남구 역삼동 123-45</span>
          </div>
        </div>

        {/* Arrival Time */}
        <div className="flex flex-col gap-3">
          <span className="text-base font-semibold text-[var(--text-primary)]">도착 예정 시간</span>
          <span className="text-[13px] text-[var(--text-secondary)]">매장 도착까지 걸리는 예상 시간을 선택해주세요</span>
          <div className="flex gap-[10px]">
            {arrivalChips.map((chip, i) => (
              <button
                key={chip}
                onClick={() => setSelectedArrival(i)}
                className={`flex h-12 flex-1 items-center justify-center rounded-xl text-sm ${
                  selectedArrival === i
                    ? 'bg-[var(--accent-primary)] font-semibold text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-medium text-[var(--text-primary)]'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        <div className="flex flex-col gap-3">
          <span className="text-base font-semibold text-[var(--text-primary)]">픽업 시간 슬롯</span>
          <span className="text-[13px] text-[var(--text-secondary)]">원하시는 픽업 시간대를 선택해주세요</span>
          <div className="flex flex-col gap-2">
            {timeSlots.map((row, ri) => (
              <div key={ri} className="flex gap-2">
                {row.map((slot) => {
                  const isSelected = selectedSlot === slot.time
                  return (
                    <button
                      key={slot.time}
                      disabled={slot.disabled}
                      onClick={() => !slot.disabled && setSelectedSlot(slot.time)}
                      className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl h-14 ${
                        isSelected
                          ? 'bg-[var(--accent-primary)]'
                          : slot.disabled
                          ? 'bg-[var(--bg-muted)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      <span
                        className={`text-sm font-semibold ${
                          isSelected ? 'text-white' : slot.disabled ? 'text-[var(--text-tertiary)]' : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {slot.time}
                      </span>
                      <span
                        className="text-[10px] font-medium"
                        style={{
                          color: isSelected ? 'rgba(255,255,255,0.8)' : slot.color || 'var(--text-tertiary)',
                        }}
                      >
                        {slot.avail}
                      </span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Confirm */}
      <BottomActionBar
        label="메뉴 선택하기"
        onClick={() => navigate('/cart')}
        subtitle={
          <>
            <Clock3 size={14} className="text-[var(--accent-primary)]" />
            <span className="text-[13px] font-medium text-[var(--accent-primary)]">
              {arrivalChips[selectedArrival]} 후 도착 · {selectedSlot} 픽업
            </span>
          </>
        }
      />
    </div>
  )
}
