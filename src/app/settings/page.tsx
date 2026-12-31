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
        <h2 className="fw6 title">Settings</h2>
        <p className="fw4">86base version: 1.0 (december 31 2026)</p>
      </main>
    </>
}