export const instant = false
import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { ll } from "../../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.account._86baserecoverycode,
  description: "",
};
import Link from "next/link"; 
import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
import { pool } from "../../../../lib/db";
export default async function recovery_code(){
    const data = await session_data()
        if(data == null){
            redirect('/account')
        }
    else if(data?.ban) redirect('/banned')
    else if (data.finished == "FALSE") redirect('/account/signedin')
    else if (data.recoverycodestatus == false) redirect ('/account/home')
    const recoverycode = crypto.randomUUID().replace(/-/g, '').slice(0, 12);

    const result = await pool.query(
        `UPDATE users SET recoverycode = crypt($1, gen_salt('bf', 10)), recoverycodegeneratedat = now(), recoverycodestatus = false WHERE id = $2;`, [recoverycode, data.id]
    );

    return(<>
            <div className="_86BID_login _86BID_login_signedin">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <h2 className="reccode">{recoverycode}</h2>
                    <p className="fw4 it">{ll.account.warningrecoverycode}</p>
                    <Link className="btn" href="/account/personal-info">{ll.account.ihavesavedthiscode}</Link>
                </Suspense>
            </div>
        </>)
}