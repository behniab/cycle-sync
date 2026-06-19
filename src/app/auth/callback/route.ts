import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

const ADMIN_EMAILS = new Set(['behniab@gmail.com'])

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')

  if (code) {
    const response = NextResponse.redirect(`${origin}/admin/dashboard`)
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { return request.cookies.getAll() },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options)
            )
          },
        },
      }
    )

    const { data: { user } } = await supabase.auth.exchangeCodeForSession(code)
      .then(async (res) => {
        await supabase.auth.getUser()
        return supabase.auth.getUser()
      })

    if (!user || !ADMIN_EMAILS.has(user.email ?? '')) {
      await supabase.auth.signOut()
      return NextResponse.redirect(`${origin}/auth/signin?error=unauthorized`)
    }

    return response
  }

  return NextResponse.redirect(`${origin}/auth/signin?error=no_code`)
}
