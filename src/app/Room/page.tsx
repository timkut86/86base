import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Room - 86base",
  description: "",
};
export default function Room(){
    return <>
      <main>
        <h2 className="fw6 title">Room is coming soon...</h2>
        <p className="fw4">But you can <Link href='/support' className="undln">support timkut86 and his project 86base.</Link></p>
      </main>
    </>
}