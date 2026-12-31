interface CardProps {
    title: string,
    text: string,
    btn_text: string
    img: string
    l: string
    key: string
}
import Link from "next/link"
import { ll } from "../../lib/languages/language"

export function Card1({title, text, btn_text=ll.MoreSN, img, l = "", key="0"}: CardProps){
    let text4card = text.slice(0, 96)
    if (text4card.length == 96){
        text4card += '...'
    }
    let title4card = title.slice(0, 32)
    if (title4card.length == 32){
        title4card += '...'
    }
    return(<>
    <Link className="card1 home_news" href={l} key={key}>
        <img src={img}/>
        <h3 className="fw6">{title4card}</h3>
        <p className="fw4">{text4card}</p>
    </Link>
    </>)
}