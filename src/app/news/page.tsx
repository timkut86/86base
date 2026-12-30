import { pool } from "../../../lib/db";
import { Card1 } from "@/functions/cards";
import type { Metadata } from "next";
import Error from "../error";
import { ll } from "../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.News + " - 86base",
  description: "",
};
export const instant = false
export default async function News() {
    //'use cache'
    try{
        const result = await pool.query(
            'SELECT * FROM news ORDER BY id DESC'
        );
        const news = result.rows;
        return (<>
            <main>
                <h2 className="fw6 title">{ll.News}</h2>
                <div className="section1 home_news">
                    <div className="cards1">
                        {news.map((nn) => (
                            <div className="card1 home_news" key={nn.id}>{<Card1 title={nn.title} text={nn.text} btn_text={ll.MoreSN} img={nn.image} l={"/news/" + nn.id}></Card1>}</div>
                        ))}
                    </div>
                </div>
            </main>
        </>);
    }
    catch (error: unknown){
        const result = await pool.query(
            `INSERT INTO reports (text) VALUES ('An error occured, while /news page was loading.')`
        );
    }
    return <Error/>
}