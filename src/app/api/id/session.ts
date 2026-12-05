'use server'
import { cookies } from 'next/headers'
import UserIF from '@/entities/user'
import { pool } from '../../../../lib/db'
import { cacheLife } from 'next/cache'

export async function createSession(session_id: string, id: string) {
  const cookieStore = await cookies()
  cookieStore.set('session_id', session_id, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    path: '/',
  })
  cookieStore.set('86bid', id, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    path: '/',
  })
}
export default async function session_data(){
  const cookieStore = await cookies()
  const session = cookieStore.get('session_id')
  const id = cookieStore.get('86bid')
  if (session == undefined){
    return null
  }
  const result = await pool.query<UserIF>(
    `SELECT * FROM users WHERE id = $1`,
    [id?.value]
  )
  const sessionlist = result.rows[0].sessions
  for (let i = 0; i != sessionlist.length; i++){
    if (session.value == sessionlist[i].toString()){
      return{
        id: result.rows[0].id,
        name: result.rows[0].name,
        secondname: result.rows[0].secondname
      }
    }
  }
  cookieStore.delete('session_id')
  cookieStore.delete('86bid')
  return null
}