'use server'

import { cookies } from 'next/headers'

export async function createSession(userId: string) {
  const cookieStore = await cookies()

  cookieStore.set('session_id', userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })
}
