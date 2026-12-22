export const instant = false
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Sign out from all devices",
  description: "",
};
import Link from "next/link"; 
import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
import Loading from "@/app/loading";
import { Suspense } from "react";
import signoutfromalldevices from "@/app/api/id/signoutfromalldevices";
export default async function _signoutfromalldevices(){
    const data = await session_data()
        if(data == null){
            redirect('/account')
        }
    else if (data.finished == "FALSE") redirect('/account/signedin')
    else return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">Are you sure that you want to sign out from all devices?</h2>
                        <Link className="btn" href='/account/privacy'>No</Link>
                        <button onClick={signoutfromalldevices}>Yes</button>
                    </div>
                </Suspense>
            </div>
        </>)
}