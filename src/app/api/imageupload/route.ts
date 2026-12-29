import { NextResponse } from "next/server";
import { pool } from "../../../../lib/db";
import session_data from "../id/session";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

export async function POST(request: Request) {
    try {
        const userdata = await session_data()
        if(userdata == null) return NextResponse.json({message: 'forbidden', status: 403})
        const formData = await request.formData();
        const img = formData.get("image");

        // Check whether a file was provided
        if (!(img instanceof File)) {
            return NextResponse.json({
                message: 'no image provided',
                status: 400
            })
        }

        // Check file size
        if (img.size > MAX_FILE_SIZE) {
            return NextResponse.json({
                message: 'image is too large',
                status: 400
            })
        }

        // Check image type
        if (!allowedTypes.includes(img.type)) {
            return NextResponse.json({
                message: 'unsupported image format',
                status: 400
            })
        }

        // Convert image into Buffer
        const buffer = Buffer.from(await img.arrayBuffer());

        // Save image in PostgreSQL
        const result = await pool.query(
            `INSERT INTO images (image, mime, name)
             VALUES ($1, $2, $3)
             RETURNING id`,
            [buffer, img.type, img.name]
        );
        return NextResponse.json({
            success: true,
            message: result.rows[0].id,
        })

    } catch (error) {
        return NextResponse.json({
                message: 'image upload failed',
                status: 500
        })
    }
}