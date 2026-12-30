import type { Metadata } from "next";
import Link from "next/link";
import { ll } from "../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.Settings +  "- 86base",
  description: "",
};
export default function Settings(){
    return <>
      <main>
        <h2 className="fw6 title">Settings are coming soon...</h2>
        <p className="fw4">But you can <Link href='/support' className="undln">support timkut86 and his project 86base.</Link></p>
      </main>
    </>
}