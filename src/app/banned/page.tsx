export const instant = false
import { redirect } from "next/navigation";
import session_data from "../api/id/session";
import Loading from "../loading";
import { Suspense } from "react";
import Link from "next/link";
import signout from "../api/id/signout";
import _delete from "../api/id/delete";
import { ll } from "../../../lib/languages/language";

export default async function Banned(){
    const data = await session_data()
    const isBanned = data?.ban
    if(!isBanned || data == null) redirect('/account')
    else return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">{ll.banned}</h2>
                        <button onClick={signout}>{ll.account.logout}</button>
                        <button onClick={_delete} style={{marginTop: '32px'}}>{ll.account.deleteyourid}</button>
                    </div>
                </Suspense>
            </div>
    </>)
}