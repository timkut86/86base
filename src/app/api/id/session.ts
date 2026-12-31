'use server'
import { cookies } from 'next/headers'
import UserIF from '@/entities/user'
import { pool } from '../../../../lib/db'
import { cacheLife } from 'next/cache'

export async function createSession(session_id: any, result: any) {
  const cookieStore = await cookies()
  const id = result.id
  const name = result.name
  cookieStore.set('session_id', session_id, {
    /*httpOnly: true,
    secure: true,
    sameSite: 'none',*/
    path: '/',
  })
  cookieStore.set('86bid', id, {
    /*httpOnly: true,
    secure: true,
    sameSite: 'none',*/
    path: '/',
  })
  cookieStore.set('86bid-name-whensigned', name, {
    /*httpOnly: true,
    secure: true,
    sameSite: 'none',*/
    path: '/',
  })
  cookieStore.set('86bid-finished', "FALSE", {
    /*httpOnly: true,
    secure: true,
    sameSite: 'none',*/
    path: '/',
  })
}
export default async function session_data(){
  try{
    const cookieStore = await cookies()
    const session = cookieStore.get('session_id')?.value.toString()
    const id = cookieStore.get('86bid')?.value.toString()
    if (session == undefined){
      return null
    }
    const result = await pool.query(
      `SELECT * FROM users WHERE id = $1`,
      [id]
    )
    const sessionlist = result?.rows[0]?.sessions
    for (let i = 0; i != sessionlist.length; i++){
      if (session == sessionlist[i].toString()){
        return{
          id: result.rows[0].id,
          name: result.rows[0].name,
          secondname: result.rows[0].secondname,
          finished: cookieStore.get('86bid-finished')?.value.toString(),
          recoverycodestatus: result.rows[0].recoverycodestatus,
          recoverycodegeneratedat: result.rows[0].recoverycodegeneratedat,
          ban: result.rows[0].ban,
          avatar: result.rows[0].avatar,
          admin: result.rows[0].admin
        }
      }
    }
    return null
  }
  catch (error){return null}
}

export async function fnshd(){
  const cookieStore = await cookies()
  cookieStore.set('86bid-finished', "TRUE", {
    /*httpOnly: true,
    secure: true,
    sameSite: 'none',*/
    path: '/',
  })
}