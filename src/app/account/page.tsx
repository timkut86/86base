export const instant = false
import type { Metadata } from "next";
import { redirect } from 'next/navigation'
import _86BID_login from "@/functions/_86bid_login";
import Loading from "../loading";
import { ll } from "../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.signingintoan86bid,
  description: "",
};
import session_data from "../api/id/session";
import { Suspense } from "react";
export default async function Account(){
    const data = await session_data()
    if(data == null){
      return <Suspense  fallback={<Loading/>}><_86BID_login/></Suspense>
    }
    else if(data?.ban) redirect('/banned')
    else if (data.finished != "FALSE") redirect('/account/home')
    else redirect('/account/signedin')
}