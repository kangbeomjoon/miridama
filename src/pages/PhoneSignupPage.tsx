import { useState } from 'react'
import { useNavigate } from 'react-router'
import { TopBar } from '@/components/shared/TopBar'
import { supabase } from '@/lib/supabase'
import { Loader2 } from 'lucide-react'

type Step = 'phone' | 'otp'

export function PhoneSignupPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function formatPhoneForSupabase(input: string): string {
    const digits = input.replace(/\D/g, '')
    if (digits.startsWith('0')) {
      return '+82' + digits.slice(1)
    }
    return '+82' + digits
  }

  function formatPhoneDisplay(input: string): string {
    const digits = input.replace(/\D/g, '')
    if (digits.length <= 3) return digits
    if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`
  }

  async function handleSendOtp() {
    if (phone.replace(/\D/g, '').length < 10) {
      setError('올바른 휴대폰 번호를 입력해주세요')
      return
    }

    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithOtp({
      phone: formatPhoneForSupabase(phone),
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    setStep('otp')
  }

  async function handleVerifyOtp() {
    if (otp.length !== 6) {
      setError('6자리 인증번호를 입력해주세요')
      return
    }

    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.verifyOtp({
      phone: formatPhoneForSupabase(phone),
      token: otp,
      type: 'sms',
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    navigate('/home', { replace: true })
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      <TopBar />

      {/* Content */}
      <div className="flex flex-col gap-8 px-6 pt-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-[-0.5px] text-[var(--text-primary)]">
            {step === 'phone' ? '휴대폰 번호를 입력해주세요' : '인증번호를 입력해주세요'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {step === 'phone' ? '인증번호를 보내드릴게요' : `${formatPhoneDisplay(phone)}로 전송된 인증번호 6자리`}
          </p>
        </div>

        {step === 'phone' ? (
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-[var(--text-secondary)]">휴대폰 번호</label>
            <input
              type="tel"
              value={formatPhoneDisplay(phone)}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="010-0000-0000"
              maxLength={13}
              className="flex h-[52px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent-primary)]"
            />
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-[var(--text-secondary)]">인증번호</label>
            <input
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="6자리 인증번호"
              maxLength={6}
              autoFocus
              className="flex h-[52px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-center text-xl font-semibold tracking-[0.3em] text-[var(--text-primary)] outline-none placeholder:text-[15px] placeholder:font-normal placeholder:tracking-normal placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent-primary)]"
            />
            <button
              onClick={handleSendOtp}
              disabled={loading}
              className="mt-1 self-end text-[13px] font-medium text-[var(--accent-primary)]"
            >
              인증번호 재전송
            </button>
          </div>
        )}

        {error && (
          <p className="text-[13px] text-[var(--status-negative)]">{error}</p>
        )}
      </div>

      <div className="flex-1" />

      {/* Submit Button */}
      <div className="px-6 pb-10">
        <button
          onClick={step === 'phone' ? handleSendOtp : handleVerifyOtp}
          disabled={loading}
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[var(--accent-primary)] disabled:opacity-50"
        >
          {loading ? (
            <Loader2 size={20} className="animate-spin text-white" />
          ) : (
            <span className="text-[15px] font-semibold text-white">
              {step === 'phone' ? '인증번호 받기' : '확인'}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
