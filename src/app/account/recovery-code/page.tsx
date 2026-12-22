export const instant = false
import type { Metadata } from "next";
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
    //else return <Changepassword/>
}