export const instant = false
import { formatToTimeZone } from "../../../../lib/converters/date";
import type { Metadata } from "next";
import { ll } from "../../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.account.yourpersonalinfo,
  description: "",
};
import Link from "next/link"; 

import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
 
export default async function Personal_info(){
    const data = await session_data()
    if(data == null){
        redirect('/account')
    }
    else if(data?.ban) redirect('/banned')
    else if (data.finished == "FALSE") redirect('/account/signedin')

    let rcs = ``
    let rcs_ = ``
    if (data.recoverycodestatus == false) {rcs = ll.account.status1; rcs_ = `unused`}
    else if (data.recoverycodestatus == null) rcs = `?`
    else rcs = ll.account.status2
    
    return(<>
        <main>
            <h2 className="fw5 title"></h2>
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
                    <div className="apm" id="apm2">
                        <div className="apm_title">
                            <Link className="btn round" href="/account/home"><img src="/icons/light_theme/Arrow Left.svg" className="lt"/><img src="/icons/dark_theme/Arrow Left.svg" className="dt"/></Link>
                            <h2 className="fw5">{ll.apms.b1}</h2>
                        </div>
                        <div className="apm_w">
                            <div className="apm_string">
                                <p className="fw5">{ll.account.name}</p>
                                <p className="fw4">{data.name}</p>
                                <Link className="btn" href='/account/changename'><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></Link>
                            </div>
                            <div className="line"></div>
                            <div className="apm_string">
                                <p className="fw5">{ll.account.secondname}</p>
                                <p className="fw4">{data.secondname}</p>
                                <Link className="btn" href='/account/changesecondname'><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></Link>
                            </div>
                            <div className="line"></div>
                            <div className="apm_string">
                                <p className="fw5">{ll.account.photo}</p>
                                <p className="fw4"><img src={data.avatar}/></p>
                                <Link className="btn" href='/account/changeimage'><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></Link>
                            </div>
                            <div className="line"></div>
                            <div className="apm_string">
                                <p className="fw5">ID</p>
                                <p className="fw4">{data.id}</p>
                            </div>
                            <div className="line"></div>
                            <div className="apm_string">
                                <p className="fw5">{ll.account.password}</p>
                                <p className="fw4"></p>
                                <Link className="btn" href='/account/changepassword'><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></Link>
                            </div>
                        </div>
                        <h2 className="fw5 apm_">{ll.account.recoverycode}</h2>
                        <p className="apm_">{ll.account.recoverycodet}</p>
                        <p className="apm_" style={{color: '#808080'}}>{ll.account.lastgenerated}{formatToTimeZone(data.recoverycodegeneratedat)}<br></br>{ll.account.status}{rcs}</p>
                        <Link className={"apm_ btn rcb" + rcs_} href='/account/recovery-code'>{ll.account.generate}</Link>
                        <h2 className="fw5 apm_">{ll.account.deleteyourid}</h2>
                        <Link className="btn apm_" href="/account/delete">{ll.account.delete}</Link>
                    </div>
                </div>
            </div>
        </main>
        </>)
}