'use server'
import { cookies } from 'next/headers'
import { pool } from "../../../../lib/db";
import { refresh } from 'next/cache';

export default async function _delete(){
        const cookieStore = await cookies()
        const session_id = cookieStore.get('session_id')?.value
        const _86bid = cookieStore.get('86bid')?.value
        if(session_id == undefined || _86bid == undefined){
            return
        }
        const result = await pool.query(
            `DELETE FROM users
             WHERE id = $1;`,
             [_86bid]
        )
        cookieStore.delete('session_id')
        refresh()
}