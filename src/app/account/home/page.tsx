export const instant = false
import { Suspense } from "react";
import Loading from "@/app/loading";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Your ID",
  description: "",
};
import signout from "@/app/api/id/signout";
import Link from "next/link"; 

import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";

export default async function Home(){
    const data = await session_data()
    if(data == null){
        redirect('/account')
    }
    else if (data.finished == "FALSE") redirect('/account/signedin')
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
                    <div className="apm" id="apm1">
                        <div className="apm1_user">
                            <img src="/icons/profile_default.png"/>
                            <div className="apm1_user_text">
                                <p className="fw5">{data.name} {data.secondname}</p>
                                <p className="fw4">#{data.id}</p>
                            </div>
                        </div>
                        <Link className="btn apm1_button" href='/account/personal-info'>
                            <img src="/icons/light_theme/User.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/User.svg" className="dt apm1_button_image"/>
                            <div className="apm1_button_text">
                                <p className="fw5">Personal Info</p>
                                <p className="fw4">Your name, photo, age, ID, change password, delete ID</p>
                            </div>
                            <img src="/icons/light_theme/Arrow right.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Arrow right.svg" className="dt apm1_button_image"/>
                        </Link>
                        <Link className="btn apm1_button" href='/account/privacy'>
                            <img src="/icons/light_theme/Shield.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Shield.svg" className="dt apm1_button_image"/>
                            <div className="apm1_button_text">
                                <p className="fw5">Privacy</p>
                                <p className="fw4">Your privacy on 86B services</p>
                            </div>
                            <img src="/icons/light_theme/Arrow right.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Arrow right.svg" className="dt apm1_button_image"/>
                        </Link>
                        <Link className="btn apm1_button" href='/account/payments'>
                            <img src="/icons/light_theme/Credit card.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Credit card.svg" className="dt apm1_button_image"/>
                            <div className="apm1_button_text">
                                <p className="fw5">Payments</p>
                                <p className="fw4">Add and delete your payments</p>
                            </div>
                            <img src="/icons/light_theme/Arrow right.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Arrow right.svg" className="dt apm1_button_image"/>
                        </Link>
                        <Link className="btn apm1_button" href='/account/services'>
                            <img src="/icons/light_theme/Layout.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Layout.svg" className="dt apm1_button_image"/>
                            <div className="apm1_button_text">
                                <p className="fw5">Services</p>
                                <p className="fw4">Your data on 86B services</p>
                            </div>
                            <img src="/icons/light_theme/Arrow right.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Arrow right.svg" className="dt apm1_button_image"/>
                        </Link>
                        <button className="btn apm1_button" onClick={signout}>
                            <img src="/icons/light_theme/Log out.svg" className="lt apm1_button_image"/><img src="/icons/dark_theme/Log out.svg" className="dt apm1_button_image"/>
                            <div className="apm1_button_text">
                                <p className="fw5">Sign out</p>
                                <p className="fw4">Sign out from all 86B services</p>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </main>
        </>)
}