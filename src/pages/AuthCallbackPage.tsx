import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { supabase } from '@/lib/supabase'
import { Loader2 } from 'lucide-react'

export function AuthCallbackPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    handleCallback()
  }, [])

  async function handleCallback() {
    const code = searchParams.get('code')
    const state = searchParams.get('state')

    try {
      if (state === 'naver' && code) {
        await handleNaverCallback(code)
      } else {
        // Kakao and other Supabase OAuth providers
        // Supabase handles the session automatically via URL hash
        const { error } = await supabase.auth.getSession()
        if (error) throw error
      }

      navigate('/home', { replace: true })
    } catch (err) {
      console.error('Auth callback error:', err)
      setError(err instanceof Error ? err.message : '인증에 실패했습니다')
    }
  }

  async function handleNaverCallback(code: string) {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
    const redirectUri = `${window.location.origin}/auth/callback`

    const response = await fetch(`${supabaseUrl}/functions/v1/naver-auth`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseAnonKey}`,
      },
      body: JSON.stringify({ code, redirect_uri: redirectUri }),
    })

    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.error || '네이버 인증에 실패했습니다')
    }

    const { email, token } = await response.json()

    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    })

    if (error) throw error
  }

  if (error) {
    return (
      <div className="mx-auto flex h-full w-full max-w-[393px] flex-col items-center justify-center gap-4 bg-[var(--bg-primary)] px-6 font-outfit">
        <p className="text-center text-[15px] text-[var(--status-negative)]">{error}</p>
        <button
          onClick={() => navigate('/login', { replace: true })}
          className="text-[15px] font-medium text-[var(--accent-primary)]"
        >
          로그인으로 돌아가기
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-[393px] flex-col items-center justify-center gap-3 bg-[var(--bg-primary)] font-outfit">
      <Loader2 size={32} className="animate-spin text-[var(--accent-primary)]" />
      <span className="text-[15px] text-[var(--text-secondary)]">로그인 중...</span>
    </div>
  )
}
