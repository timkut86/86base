export const instant = false
import type { Metadata } from "next";
import { ll } from "../../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.changeimage,
  description: "",
};
import Link from "next/link"; 
import { redirect } from "next/navigation";
import session_data from "@/app/api/id/session";
import Changeimage from "@/functions/_86bid_changeimage";
export default async function changeimage(){
    const data = await session_data()
        if(data == null){
            redirect('/account')
        }
    else if(data?.ban) redirect('/banned')
    else if (data.finished == "FALSE") redirect('/account/signedin')
    else return <Changeimage/>
}