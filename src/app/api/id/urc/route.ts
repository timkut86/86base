import { pool } from "../../../../../lib/db"
import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'
import { NextResponse } from 'next/server'
import { createSession } from "../session"
import { redirect } from "next/navigation"

export async function POST(request: Request) {
    try {
        const { id, password, recoverycode_ } = await request.json()

        if (
            typeof id !== 'string' ||
            typeof password !== 'string' ||
            !id.trim() ||
            !password
        ) {
            return NextResponse.json(
                { error: 'ID and password are required' },
                { status: 400 }
            )
        }

        // Find user in PostgreSQL
        const result = await pool.query(
            `SELECT *
             FROM users
             WHERE id = $1`,
            [id]
        )

        const user = result.rows[0]

        // Check whether user exists
        if (!user) {
            return NextResponse.json(
                { error: 'Invalid ID, password or recovery code' },
                { status: 401 }
            )
        }

        // Compare passwords
        const passwordMatch = await bcrypt.compare(
            recoverycode_,
            user.recoverycode
        )

        if (!passwordMatch) {
            return NextResponse.json(
                { error: 'Invalid ID, password or recovery code' },
                { status: 401 }
            )
        }

        // Create session token
        const session = crypto.randomUUID()
        const result1 = await pool.query(
            `UPDATE users 
            SET sessions = ARRAY[]::text[]
            WHERE id = $1;`,
            [user.id]
        )
        const result2 = await pool.query(
            `UPDATE users
             SET sessions = sessions || $1::text
             WHERE id = $2;`,
            [session, user.id]
        )
        const result3 = await pool.query(
            `UPDATE users
             SET password = crypt($2, gen_salt('bf', 10))
             WHERE id = $1;`,
            [user.id, password]
        )
        const result4 = await pool.query(
            `UPDATE users
             SET recoverycodestatus = true
             WHERE id = $1;`,
            [user.id]
        )
        createSession(session, result.rows[0])

        // Return response and save session in cookie
        const response = NextResponse.json({
            message: 'Password reset successful!',
            id: user.id,
            name: user.name,
            session: session
        })

        return response

    } catch (error) {
        console.error(error)

        try{
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while logging in. (Password reset)')`
            );
        }
        catch(error){}

        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}