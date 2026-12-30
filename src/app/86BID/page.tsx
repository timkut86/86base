import type { Metadata } from "next";
import { redirect } from "next/navigation";
export const metadata: Metadata = {
  title: "86base ID",
  description: "",
};
export default function _86BID(){
    redirect('/account')
    //here will be an about page of 86BID
}