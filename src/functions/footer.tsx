'use cache'
import Link from "next/link"
import { ll } from "../../lib/languages/language"
export default async function Footer(){
    return(<>
        <div className="line"></div>
        <footer>
            <div className="footer_part_1">
                <div><img src="/logos/logo2.png"/></div>
                <p>@{new Date().getFullYear()} timkut86<br></br>{ll.allrightsreserved}</p>
            </div>
            <div className="footer_part_2">
                <Link className="btn "href="/about">{ll.about}</Link>
                <Link className="btn "href="/terms">{ll.Terms}</Link>
                <Link className="btn "href="/news">{ll.News}</Link>
                <Link className="btn "href="/services">{ll.Services}</Link>
                <Link className="btn "href="/account">{ll.yourid}</Link>
                <Link className="btn "href="/settings">{ll.Settings}</Link>
                <Link className="btn "href="/support">{ll.Support}</Link>
                <Link className="btn "href="https://github.com/timkut86/86base">{ll.Repo}</Link>
            </div>
        </footer>
    </>)
}