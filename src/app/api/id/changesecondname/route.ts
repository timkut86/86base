export const instant = false
import { pool } from "../../../../../lib/db"
import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'
import { NextResponse } from 'next/server'
import session_data from "../session"
import { redirect } from "next/navigation"

export async function POST(request: Request) {
    try {
        const {name} = await request.json()
        const d = await session_data()
        const id = d?.id
        if(d == null) return

        if (
            typeof name !== 'string' ||
            !name.trim()
        ) {
            return NextResponse.json(
                { message: 'Invalid input' },
                { status: 400 }
            )
        }

        // Find user in PostgreSQL
        const result = await pool.query(
            `UPDATE users
             SET secondname = $1
             WHERE id = $2`,
            [name, id]
        )
        const response = NextResponse.json({
            message: 'Renamed to ' + name,
        })
        return response

    } catch (error) {
        console.error(error)

        try{
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while a second name was changing.')`
            );
        }
        catch(error){}

        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        )
    }
}