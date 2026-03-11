import { useNavigate } from 'react-router'
import { MessageCircle, Smartphone, Utensils } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export function LoginPage() {
  const navigate = useNavigate()

  async function handleKakaoLogin() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'kakao',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) console.error('Kakao login error:', error)
  }

  function handleNaverLogin() {
    const clientId = import.meta.env.VITE_NAVER_CLIENT_ID
    const redirectUri = encodeURIComponent(`${window.location.origin}/auth/callback`)
    const state = 'naver'

    window.location.href =
      `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}`
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col bg-[var(--bg-primary)] font-outfit">
      {/* Top Section */}
      <div className="flex flex-col items-center gap-2 px-6 pt-[120px] pb-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-primary)]">
          <Utensils size={32} className="text-white" />
        </div>
        <span className="text-[28px] font-bold tracking-[-0.5px] text-[var(--text-primary)]">미리담아</span>
        <span className="text-sm text-[var(--text-secondary)]">미리 주문하고, 바로 픽업하세요</span>
      </div>

      {/* Login Buttons */}
      <div className="flex flex-col gap-3 px-6">
        <button
          onClick={handleKakaoLogin}
          className="flex h-[52px] items-center justify-center gap-2 rounded-xl bg-[var(--kakao)]"
        >
          <MessageCircle size={20} className="text-[#191919]" />
          <span className="text-[15px] font-semibold text-[#191919]">카카오로 시작하기</span>
        </button>

        <button
          onClick={handleNaverLogin}
          className="flex h-[52px] items-center justify-center gap-2 rounded-xl bg-[var(--naver)]"
        >
          <span className="text-lg font-bold text-white">N</span>
          <span className="text-[15px] font-semibold text-white">네이버로 시작하기</span>
        </button>

        <button
          onClick={() => navigate('/signup/phone')}
          className="flex h-[52px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          <Smartphone size={20} className="text-[var(--text-primary)]" />
          <span className="text-[15px] font-semibold text-[var(--text-primary)]">휴대폰 번호로 시작하기</span>
        </button>
      </div>

      <div className="flex-1" />

      {/* Terms */}
      <div className="flex flex-col items-center gap-1 px-6 pb-10">
        <span className="text-xs text-[var(--text-tertiary)]">시작하면 이용약관 및 개인정보처리방침에</span>
        <span className="text-xs text-[var(--text-tertiary)]">동의하는 것으로 간주됩니다.</span>
      </div>
    </div>
  )
}
