export const instant = false
import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "@/app/loading";
export const metadata: Metadata = {
  title: "86base Recovery Code",
  description: "",
};
import Link from "next/link"; 
import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
//import Changepassword from "@/functions/_86bid_changepassword";
export default async function recovery_code(){
    const data = await session_data()
        if(data == null){
            redirect('/account')
        }
    else if (data.finished == "FALSE") redirect('/account/signedin')
    const recoverycode = crypto.randomUUID().replace(/-/g, '').slice(0, 12);


    return(<>
            <div className="_86BID_login _86BID_login_signedin">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <h2 className="reccode">{recoverycode}</h2>
                    <p className="fw4 it">Warning! You confirm recovery code generation by pressing button "Next". You won't be able to log in with your old recovery code.</p>
                    <button style={{marginBottom: '24px'}} className="btn">Next</button>
                    <button className="btn">Undo</button>
                </Suspense>
            </div>
        </>)
}