'use server'
import { cookies } from 'next/headers'
import { pool } from "../../../../lib/db";
import { refresh } from 'next/cache';

export default async function _delete(){
    try{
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
    catch(error){
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while deleting an 86BID.')`
            );
            return error
    }
}