import { createClient } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const supabase = createClient()

  let query = supabase.from('productos').select('*')

  const cat = searchParams.get('cat')
  const gender = searchParams.get('gender')
  const tag = searchParams.get('tag')
  const q = searchParams.get('q')

  if (cat)    query = query.eq('cat', cat)
  if (gender) query = query.eq('gender', gender)
  if (tag)    query = query.eq('tag', tag)
  if (q)      query = query.ilike('name', `%${q}%`)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}