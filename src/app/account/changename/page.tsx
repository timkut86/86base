export const instant = false
import type { Metadata } from "next";
import { ll } from "../../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.account.changename,
  description: "",
};
import Link from "next/link"; 
import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
import Changename from "@/functions/_86bid_changename";
export default async function changename(){
    const data = await session_data()
        if(data == null){
            redirect('/account')
        }
    else if(data?.ban) redirect('/banned')
    else if (data.finished == "FALSE") redirect('/account/signedin')
    else return <Changename/>
}