'use cache'
import Link from "next/link"
export default async function Footer(){
    return(<>
        <div className="line"></div>
        <footer>
            <div className="footer_part_1">
                <div><img src="/logos/logo2.png"/></div>
                <p>@{new Date().getFullYear()} timkut86<br></br>All rights reserved</p>
            </div>
            <div className="footer_part_2">
                <Link className="btn "href="/about">About</Link>
                <Link className="btn "href="/terms">Terms</Link>
                <Link className="btn "href="/news">News</Link>
                <Link className="btn "href="/services">Services</Link>
                <Link className="btn "href="/account">Your ID</Link>
                <Link className="btn "href="/settings">Settings</Link>
                <Link className="btn "href="/support">Support</Link>
                <Link className="btn "href="https://github.com/timkut86/86base">Repo</Link>
            </div>
        </footer>
    </>)
}