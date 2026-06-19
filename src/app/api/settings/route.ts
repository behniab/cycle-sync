import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

const MASK = '••••••••••••••••'

export async function GET() {
  const supabase = createAdminClient()
  const { data } = await supabase.from('settings').select('*').single()
  if (!data) return NextResponse.json({ settings: null })
  return NextResponse.json({
    settings: { ...data, anthropic_api_key: data.anthropic_api_key ? MASK : '' }
  })
}

export async function POST(req: NextRequest) {
  const supabase = createAdminClient()
  const body = await req.json()
  const { anthropic_api_key, ...rest } = body
  const update: Record<string, unknown> = { id: 1, ...rest }
  if (anthropic_api_key && anthropic_api_key !== MASK) update.anthropic_api_key = anthropic_api_key
  const { error } = await supabase.from('settings').upsert(update)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
