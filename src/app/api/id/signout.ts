'use server'
import { cookies } from 'next/headers'
import { pool } from "../../../../lib/db";
import { NextResponse } from 'next/server'
import { refresh } from 'next/cache';

export default async function signout(){
    try{
        const cookieStore = await cookies()
        const session_id = cookieStore.get('session_id')?.value
        const _86bid = cookieStore.get('86bid')?.value
        if(session_id == undefined || _86bid == undefined){
            return
        }
        const result = await pool.query(
            `UPDATE users
             SET sessions = array_remove(sessions, $1)
             WHERE id = $2;`,
             [session_id, _86bid]
        )
        refresh()
    }
    catch(error){
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while signing out from an 86BID.')`
            );
            return error
    }
}