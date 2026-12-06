import { pool } from "../../../../../lib/db"
import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'
import { NextResponse } from 'next/server'
import { createSession } from "../session"
import { redirect } from "next/navigation"

export async function POST(request: Request) {
    try {
        const { id, password } = await request.json()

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
            `SELECT id, name, secondname, password
             FROM users
             WHERE id = $1`,
            [id]
        )

        const user = result.rows[0]

        // Check whether user exists
        if (!user) {
            return NextResponse.json(
                { error: 'Invalid ID or password' },
                { status: 401 }
            )
        }

        // Compare passwords
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        )

        if (!passwordMatch) {
            return NextResponse.json(
                { error: 'Invalid ID or password' },
                { status: 401 }
            )
        }

        // Create session token
        const session = crypto.randomUUID()
        const cs = await pool.query(
            `UPDATE users 
            SET sessions = sessions || $1::text 
            WHERE id = $2;`,
            [session, user.id]
        )
        createSession(session, user.id)

        // Return response and save session in cookie
        const response = NextResponse.json({
            message: 'Login successful!',
            user: {
                id: user.id,
                session: session
            }
        })

        return response

    } catch (error) {
        console.error(error)

        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}