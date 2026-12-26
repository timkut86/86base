export const instant = false
import type { Metadata } from "next";
import { ll } from "../../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.account.delete86bid,
  description: "",
};
import Link from "next/link"; 
import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
import Loading from "@/app/loading";
import { Suspense } from "react";
import _delete from "@/app/api/id/delete";
export default async function Delete(){
    const data = await session_data()
        if(data == null){
            redirect('/account')
        }
    else if(data?.ban) redirect('/banned')
    else if (data.finished == "FALSE") redirect('/account/signedin')
    else return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">{ll.account.areyousuredelete}</h2>
                        <Link className="btn" href='/account/personal-info'>{ll.account.no}</Link>
                        <button onClick={_delete}>{ll.account.yes}</button>
                    </div>
                </Suspense>
            </div>
        </>)
}