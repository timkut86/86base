export const instant = false
import "../css/nav.css"
import Image from "next/image"
import Link from "next/link"
import { ll } from "../../lib/languages/language"
import session_data from "@/app/api/id/session"

export default async function Nav(){
    const data = await session_data()
    let image = undefined
    if (data == null) image = "/icons/profile_default.png"
    else image = data.avatar
    return(<>
        <nav>
            <div className="nav">
                <Link href="/" className="nav_logo logo"><img src="/logos/86base_logo1.svg"/></Link>
                <div className="nav_buttons">
                    <Link href="/news" className="nav-btn fw5">{ll.nav1}</Link>
                    <Link href="/services" className="nav-btn fw5">{ll.nav2}</Link>
                    <Link href="/about" className="nav-btn fw5">{ll.nav3}</Link>     
                </div>
                <Link href="/account" className="nav_ava ava"><img src={image} alt="avatar"/></Link>
            </div>
        </nav>
    </>)
}