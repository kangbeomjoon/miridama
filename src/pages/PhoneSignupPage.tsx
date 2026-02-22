import { useNavigate } from 'react-router'
import { TopBar } from '@/components/shared/TopBar'

export function PhoneSignupPage() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      <TopBar />

      {/* Content */}
      <div className="flex flex-col gap-8 px-6 pt-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-[-0.5px] text-[var(--text-primary)]">
            휴대폰 번호를 입력해주세요
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">인증번호를 보내드릴게요</p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[13px] font-medium text-[var(--text-secondary)]">휴대폰 번호</label>
          <div className="flex h-[52px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4">
            <span className="text-[15px] text-[var(--text-tertiary)]">010-0000-0000</span>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      {/* Submit Button */}
      <div className="px-6 pb-10">
        <button
          onClick={() => navigate('/home')}
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[var(--accent-primary)]"
        >
          <span className="text-[15px] font-semibold text-white">인증번호 받기</span>
        </button>
      </div>
    </div>
  )
}
