export const instant = false
import { pool } from "../../../../../lib/db"
import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'
import { NextResponse } from 'next/server'
import session_data from "../session"
import { redirect } from "next/navigation"

export async function POST(request: Request) {
    try {
        const {oldp, newp} = await request.json()
        const d = await session_data()
        const id = d?.id
        if(d == null) return

        if (
            !oldp ||
            !newp
        ) {
            return NextResponse.json(
                { message: 'Invalid input' },
                { status: 400 }
            )
        }

        // Find user in PostgreSQL
        const result1 = await pool.query(
            `SELECT id, name, secondname, password
             FROM users
             WHERE id = $1`,
            [id]
        )

        const user = result1.rows[0]

        const passwordMatch = await bcrypt.compare(
            oldp,
            user.password
        )
        
        if (!passwordMatch) {
            return NextResponse.json(
                { error: 'Incorrect old password ' },
                { status: 401 }
            )
        }

        const result2 = await pool.query(
            `UPDATE users
             SET password = crypt($1, gen_salt('bf', 10))
             WHERE id = $2`,
            [newp, id]
        )

        const response = NextResponse.json({
            message: 'Password changed',
        })
        return response

    } catch (error) {
        console.error(error)
        try{
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while a password was changing.')`
            );
        }
        catch(error){}
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        )
    }
}