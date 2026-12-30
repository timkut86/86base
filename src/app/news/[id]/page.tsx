export const instant = false
import _aNews from "@/functions/aNews"
import { pool } from "../../../../lib/db"

export default async function _news({params,}: {params: Promise<{ id: string }>}) {
    const { id } = await params
    const get = await pool.query(`SELECT * FROM news WHERE id = $1;`, [id])
    return <_aNews/>
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const get = await pool.query(`SELECT * FROM news WHERE id = $1;`, [id])
  return { title: get.rows[0].title + ' - 86base', description: get.rows[0].text, openGraph: { images: [get.rows[0].image] } };
}