export const instant = false
import { formatToTimeZone } from "../../../../lib/converters/date";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Your Personal Info",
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
    else if (data.finished == "FALSE") redirect('/account/signedin')

    let rcs = ``
    if (data.recoverycodestatus == false) rcs = `unused`
    else if (data.recoverycodestatus == null) rcs = `?`
    else rcs = `used`
    
    return(<>
        <main>
            <h2 className="fw5 title"></h2>
            <div className="account_page">
                <div className="account_menu">
                    <div className="cc"><div className="c"></div></div>
                    <div className="account_menu_buttons">
                        <Link className="btn account_menu_btn" href='/account/home'><img src="/icons/light_theme/Home.svg" className="lt"/><img src="/icons/dark_theme/Home.svg" className="dt"/>Home</Link>
                        <Link className="btn account_menu_btn" href='/account/personal-info'><img src="/icons/light_theme/User.svg" className="lt"/><img src="/icons/dark_theme/User.svg" className="dt"/>Personal Info</Link>
                        <Link className="btn account_menu_btn" href='/account/privacy'><img src="/icons/light_theme/Shield.svg" className="lt"/><img src="/icons/dark_theme/Shield.svg" className="dt"/>Privacy</Link>
                        <Link className="btn account_menu_btn" href='/account/payments'><img src="/icons/light_theme/Credit card.svg" className="lt"/><img src="/icons/dark_theme/Credit card.svg" className="dt"/>Payments</Link>
                        <Link className="btn account_menu_btn" href='/account/services'><img src="/icons/light_theme/Layout.svg" className="lt"/><img src="/icons/dark_theme/Layout.svg" className="dt"/>Services</Link>
                    </div>
                </div>
                <div className="account_page_main">
                    <div className="apm" id="apm2">
                        <div className="apm_title">
                            <Link className="btn round" href="/account/home"><img src="/icons/light_theme/Arrow Left.svg" className="lt"/><img src="/icons/dark_theme/Arrow Left.svg" className="dt"/></Link>
                            <h2 className="fw5">Your Info</h2>
                        </div>
                        <div className="apm_string">
                            <p className="fw5">Name</p>
                            <p className="fw4">{data.name}</p>
                            <Link className="btn" href='/account/changename'><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></Link>
                        </div>
                        <div className="line"></div>
                        <div className="apm_string">
                            <p className="fw5">Second name</p>
                            <p className="fw4">{data.secondname}</p>
                            <Link className="btn" href='/account/changesecondname'><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></Link>
                        </div>
                        <div className="line"></div>
                        <div className="apm_string">
                            <p className="fw5">Photo</p>
                            <p className="fw4"><img src="/icons/profile_default.png"/></p>
                            <button><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></button>
                        </div>
                        <div className="line"></div>
                        <div className="apm_string">
                            <p className="fw5">ID</p>
                            <p className="fw4">{data.id}</p>
                        </div>
                        <div className="line"></div>
                        <div className="apm_string">
                            <p className="fw5">Password</p>
                            <p className="fw4"></p>
                            <Link className="btn" href='/account/changepassword'><img src="/icons/light_theme/Edit 2.svg" className="lt"/><img src="/icons/dark_theme/Edit 2.svg" className="dt"/></Link>
                        </div>
                        <h2 className="fw5 apm_">Recovery Code</h2>
                        <p className="apm_">This code can be used only once. You won't be able to see it again.<br></br>Once you have used this code, you'll be able to generate a new one.</p>
                        <p className="apm_" style={{color: '#808080'}}>Last generated: {formatToTimeZone(data.recoverycodegeneratedat)}<br></br>Status: {rcs}</p>
                        <Link className={"apm_ btn rcb" + rcs} href='/account/recovery-code'>Generate</Link>
                        <h2 className="fw5 apm_">Delete your ID</h2>
                        <Link className="btn apm_" href="/account/delete">Delete</Link>
                    </div>
                </div>
            </div>
        </main>
        </>)
}