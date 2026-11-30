import type { Metadata } from "next";
import _86bid_page from "@/functions/_86bid_page";
import _86BID_login from "@/functions/_86bid_login";
export const metadata: Metadata = {
  title: "Your ID",
  description: "",
};
import { session_data } from "../api/id/session";
export default function Account(){
    if(session_data.toString() == `["NO"]`){
      return <_86BID_login/>
    }
    else return <_86bid_page/>
}