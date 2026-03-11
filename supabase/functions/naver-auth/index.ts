import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { code, redirect_uri } = await req.json()

    if (!code || !redirect_uri) {
      return new Response(
        JSON.stringify({ error: 'code and redirect_uri are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    const naverClientId = Deno.env.get('NAVER_CLIENT_ID')!
    const naverClientSecret = Deno.env.get('NAVER_CLIENT_SECRET')!

    // 1. Exchange authorization code for Naver access token
    const tokenResponse = await fetch('https://nid.naver.com/oauth2.0/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: naverClientId,
        client_secret: naverClientSecret,
        code,
        redirect_uri,
      }),
    })

    const tokens = await tokenResponse.json()

    if (tokens.error) {
      return new Response(
        JSON.stringify({ error: `Naver token error: ${tokens.error_description}` }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // 2. Get Naver user profile
    const profileResponse = await fetch('https://openapi.naver.com/v1/nid/me', {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    })

    const profileData = await profileResponse.json()

    if (profileData.resultcode !== '00') {
      return new Response(
        JSON.stringify({ error: 'Failed to get Naver profile' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    const profile = profileData.response

    // 3. Create Supabase admin client
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    const email = profile.email || `naver_${profile.id}@naver.placeholder`

    // 4. Try to create user (ignore error if already exists)
    await supabaseAdmin.auth.admin.createUser({
      email,
      email_confirm: true,
      user_metadata: {
        full_name: profile.name || profile.nickname,
        avatar_url: profile.profile_image,
        provider: 'naver',
        naver_id: profile.id,
      },
    })

    // 5. Update metadata for existing users (in case they signed up via different provider)
    const { data: { users } } = await supabaseAdmin.auth.admin.listUsers({ perPage: 1000 })
    const existingUser = users.find((u) => u.email === email)

    if (existingUser) {
      await supabaseAdmin.auth.admin.updateUserById(existingUser.id, {
        user_metadata: {
          ...existingUser.user_metadata,
          naver_id: profile.id,
          avatar_url: existingUser.user_metadata?.avatar_url || profile.profile_image,
          full_name: existingUser.user_metadata?.full_name || profile.name || profile.nickname,
        },
      })
    }

    // 6. Generate magic link OTP for the user
    const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
      type: 'magiclink',
      email,
    })

    if (linkError) {
      return new Response(
        JSON.stringify({ error: linkError.message }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // 7. Return email and OTP token (client will call verifyOtp)
    return new Response(
      JSON.stringify({
        email,
        token: linkData.properties.email_otp,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  }
})
