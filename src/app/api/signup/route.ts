import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '../../../lib/superbase'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { name, email, institute_name, city, role } = body

  if (!name || !email) {
    return NextResponse.json({ error: 'Name and email are required' }, { status: 400 })
  }

  const { error } = await supabase
    .from('leads')
    .insert([{ name, email, institute_name, city, role }])

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ error: 'This email is already registered.' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }

  return NextResponse.json({ success: true }, { status: 200 })
}