'use server'
import { cookies } from 'next/headers'
import { pool } from "../../../../lib/db";
import { NextResponse } from 'next/server'
import { refresh } from 'next/cache';
import { redirect } from 'next/navigation';

export default async function signoutfromalldevices(){
    try{
        const cookieStore = await cookies()
        const session_id = cookieStore.get('session_id')?.value
        const _86bid = cookieStore.get('86bid')?.value
        if(session_id == undefined || _86bid == undefined){
            return
        }
        const result1 = await pool.query(
            `UPDATE users
             SET sessions = ARRAY[]::text[]
             WHERE id = $1;`,
             [_86bid]
        )
        const result2 = await pool.query(
            `UPDATE users
             SET sessions = sessions || $1::text
             WHERE id = $2;`,
             [session_id, _86bid]
        )
        redirect('account/home')
    }
    catch(error){
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while signing out from all devices.')`
            );
            return error
    }
}