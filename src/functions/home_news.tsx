import { pool } from "../../lib/db";
import NewsIF from "@/entities/news";
import Link from "next/link"
import { Card1 } from "./cards"
import Error from "@/app/error";
import { ll } from "../../lib/languages/language";
export const instant = false
export default async function Home_news(){
    //'use cache'
    try{
        const result = await pool.query<NewsIF>(
            'SELECT * FROM news ORDER BY id DESC'
        );
        const news = result.rows;
        return(<>
            <div className="section1 home_news">
                <h2 className="fw6">{ll.News}</h2>
                <div className="cards1">
                    {news.slice(0, 4).map((nn) => (
                        <div className="card1 home_news" key={nn.id}>{<Card1 title={nn.title} text={nn.text} btn_text={ll.MoreSN} img="/" l=""></Card1>}</div>
                    ))}
                </div>
                <Link className="btn fw5" href="news">{ll.MoreSN}</Link>
            </div>
        </>)
    }
    catch (error: unknown){
        try{
            const result = await pool.query(
                `INSERT INTO reports (text) VALUES ('An error occured, while home page was loading.')`
            );
        }
        catch(error){}
    }
    return <Error/>
}