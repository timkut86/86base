interface CardProps {
    title: string,
    text: string,
    btn_text: string
    img: string
    l: string
}
import Link from "next/link"
import { ll } from "../../lib/languages/language"

export function Card1({title, text, btn_text=ll.MoreSN, img, l = ""}: CardProps){
    let text4card = text.slice(0, 77)
    if (text4card.length == 77){
        text4card += '...'
    }
    let title4card = title.slice(0, 12)
    if (title4card.length == 12){
        title4card += '...'
    }
    return(<>
        <img src={img}/>
        <h3 className="fw6">{title4card}</h3>
        <p className="fw4">{text4card}</p>
        <Link className="fw5 btn" href={l}>{btn_text}</Link>
    </>)
}