import type { Metadata } from "next";
import _86bid_page from "@/functions/_86bid_page";
import _86BID_login from "@/functions/_86bid_login";
export const metadata: Metadata = {
  title: "Your ID",
  description: "",
};
export default function Account(){
    return <_86BID_login/>
}