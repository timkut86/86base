import { pool } from "../../../../../lib/db"

export async function POST(request: Request) {
    try {
        const body = await request.json()

        const { name, secondname, password } = body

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
            `INSERT INTO users (name, second_name, password)
             VALUES ($1, $2, crypt($3, gen_salt('bf', 10)))
             RETURNING *`,
            [name.trim(), secondname.trim(), password.trim()]
        )

        return Response.json(
            {
                message: 'ID created successfully!',
                contact: result.rows[0]
            },
            { status: 201 }
        )

    } catch (error) {
        console.error(error)

        return Response.json(
            { error: 'Something went wrong' },
            { status: 500 }
        )
    }
}