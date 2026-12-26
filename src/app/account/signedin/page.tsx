export const instant = false
import type { Metadata } from "next";
import { ll } from "../../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.welcome,
  description: "",
};
import Loading from "@/app/loading";
import { Suspense } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { fnshd } from "@/app/api/id/session";
import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
export default async function Signedin(){
    const data = await session_data()
    if(data == null){
        redirect('/account')
    }
    else if(data?.ban) redirect('/banned')
    else if (data.finished != "FALSE") redirect('/account/home')
    const cookieStore = await cookies()
    const id = cookieStore.get('86bid')?.value.toString()
    const name = cookieStore.get('86bid-name-whensigned')?.value.toString()
        return(<>
            <div className="_86BID_login _86BID_login_signedin">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <img className="_86BID_login_signedin_img" src="/icons/profile_default.png"/>
                    <h2 className="fw5">{ll.welcometo86base}<br></br> {name}!</h2>
                    <p className="fw4 it">{ll.hereisyourid}{id}.<br></br>{ll.SAVEid}</p>
                    <button className="btn" onClick={fnshd}>{ll.next}</button>
                </Suspense>
            </div>
        </>)
}