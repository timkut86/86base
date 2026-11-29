'use server'

import { cookies } from 'next/headers'

export async function createSession(session_id: string) {
  const cookieStore = await cookies()

  cookieStore.set('session_id', session_id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })
}
