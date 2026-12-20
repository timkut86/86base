import { pool } from "../../../../../lib/db"

export async function POST(request: Request) {
    try {
        const body = await request.json()

        const { name, secondname, password } = body
        const session = crypto.randomUUID()

        // Validate input
        if (
            typeof name !== 'string' ||
            typeof secondname !== 'string' ||
            !name.trim() ||
            !secondname.trim() ||
            name.length > 100 ||
            secondname.length > 100
        ) {
            return Response.json(
                { error: 'Invalid input' },
                { status: 400 }
            )
        }

        // Insert data into PostgreSQL
        const result = await pool.query(
            `INSERT INTO users (name, secondname, password, sessions)
             VALUES ($1, $2, crypt($3, gen_salt('bf', 10)), ARRAY[$4])
             RETURNING id, name`,
            [name.trim(), secondname.trim(), password.trim(), session]
        )
        return Response.json({
            name: result.rows[0].name,
            id: result.rows[0].id,
            session: session
        })

    } catch (error) {
        console.error(error)
        try{
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while signing up.')`
            );
        }
        catch(error){}
        return Response.json(
            { error: 'Something went wrong' },
            { status: 500 }
        )
    }
}