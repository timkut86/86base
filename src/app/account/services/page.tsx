export const instant = false
import type { Metadata } from "next";
import { ll } from "../../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.account.youon86bsercices,
  description: "",
}; 

import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
 
import Link from "next/link";
export default async function Personal_info(){
    const data = await session_data()
    if(data == null){
        redirect('/account')
    }
    else if(data?.ban) redirect('/banned')
    else if (data.finished == "FALSE") redirect('/account/signedin')
    return(<>
        <main>
            <h2 className="fw6 title"></h2>
            <div className="account_page">
                <div className="account_menu">
                    <div className="cc"><div className="c"></div></div>
                    <div className="account_menu_buttons">
                        <Link className="btn account_menu_btn" href='/account/home'><img src="/icons/light_theme/Home.svg" className="lt"/><img src="/icons/dark_theme/Home.svg" className="dt"/>{ll.apms.b0}</Link>
                        <Link className="btn account_menu_btn" href='/account/personal-info'><img src="/icons/light_theme/User.svg" className="lt"/><img src="/icons/dark_theme/User.svg" className="dt"/>{ll.apms.b1}</Link>
                        <Link className="btn account_menu_btn" href='/account/privacy'><img src="/icons/light_theme/Shield.svg" className="lt"/><img src="/icons/dark_theme/Shield.svg" className="dt"/>{ll.apms.b2}</Link>
                        <Link className="btn account_menu_btn" href='/account/payments'><img src="/icons/light_theme/Credit card.svg" className="lt"/><img src="/icons/dark_theme/Credit card.svg" className="dt"/>{ll.apms.b3}</Link>
                        <Link className="btn account_menu_btn" href='/account/services'><img src="/icons/light_theme/Layout.svg" className="lt"/><img src="/icons/dark_theme/Layout.svg" className="dt"/>{ll.apms.b4}</Link>
                    </div>
                </div>
                <div className="account_page_main">
                    <div className="apm" id="apm3">
                        <div className="apm_title">
                            <Link className="btn round" href="/account/home"><img src="/icons/light_theme/Arrow Left.svg" className="lt"/><img src="/icons/dark_theme/Arrow Left.svg" className="dt"/></Link>
                            <h2 className="fw5">{ll.apms.b4}</h2>
                        </div>
                        <div className={"admin-" + data.admin}>
                            <h2 className="fw5 apm_">86base Admin Panel</h2>
                            <Link href={process.env._86BAP || "http://localhost:1000/"} className="btn apm_ admin-">Open</Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
        </>)
}