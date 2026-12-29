import { NextResponse } from "next/server";
import { pool } from "../../../../../lib/db";

export async function POST(request: any){
    try{
        const {path, id} = await request.json()
        const action = await pool.query(`UPDATE users SET avatar = $1 WHERE id = $2;`, [path, id])
        return NextResponse.json({
            message: 'photo set',
        })
    }
    catch(e){
        return NextResponse.json({
            message: 'error',
            status: 500
        })
    }
}