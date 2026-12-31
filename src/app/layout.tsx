export const instant = false
import type { Metadata } from "next";
import { ll } from "../../lib/languages/language";
export const metadata: Metadata = {
  title: "86base - " + ll.sitetitle,
  description: `A fake "technology company" that provides internet products`,
  icons: {
    icon: '/logos/86base_logo1.svg',
  },
};

import { Suspense } from "react";

import "./globals.css";
import "../css/body.css"
import "../css/fonts.css"
import "../css/404.css"
import "../css/banners.css"
import "../css/sections.css"
import "../css/buttons.css"
import "../css/footer.css"
import "../css/account.css"
import "../css/alertwindow.css"
import '../css/aNews.css'
import "../css/about.css"
import "../css/twistlogo.css"

import Nav from "@/functions/nav";
import Loading from "./loading";
import Footer from "@/functions/footer";

import session_data from "./api/id/session";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  'use cache: private'
  session_data()
  return (
    <html
      lang={ll.l}
      className={``}
    >
      <body className="">
        <Nav/>
        <main>
          <Suspense fallback={<Loading/>}>
            {children}
          </Suspense>
        </main>
        <Footer/>
      </body>
    </html>
  );
}
