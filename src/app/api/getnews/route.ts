import { NextResponse } from "next/server";
import { pool } from "../../../../lib/db";

export async function POST(request: any){
    try{
        const body = await request.json()
        const {id} = body
        const search = await pool.query(`SELECT * FROM news WHERE id = $1`, [id])
        const news = search.rows[0]
        const response = NextResponse.json({
            message: 'found',
            title: news.title,
            text: news.text,
            image: news.image,
            time: news.time
        })
        return response
    }
    catch (e) {
        return NextResponse.json({
            message: 'not found',
            error: e,
            status: 404,
        })
    }
}