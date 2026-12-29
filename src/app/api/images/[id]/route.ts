import { pool } from "../../../../../lib/db";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!/^\d+$/.test(id)) {
            return new Response("Invalid ID", { status: 400 });
        }

        const result = await pool.query(
            `SELECT image, mime
             FROM images
             WHERE id = $1`,
            [id]
        );

        if (result.rows.length === 0) {
            return new Response("Image not found", {
                status: 404,
            });
        }

        const image = result.rows[0];

        return new Response(
            new Uint8Array(image.image),
            {
                headers: {
                    "Content-Type": image.mime,
                    "Cache-Control": "private, max-age=3600",
                    "X-Content-Type-Options": "nosniff",
                },
            }
        );

    } catch (error) {
        console.error("Image retrieval error:", error);

        return new Response("Failed to retrieve image", {
            status: 500,
        });
    }
}