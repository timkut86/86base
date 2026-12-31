import { Card1 } from "@/functions/cards";
import type { Metadata } from "next";
import { ll } from "../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.Services + " - 86base",
  description: "",
};
export default function Services() {
    return (<>
        <main>
            <h2 className="fw6 title">{ll.Services}</h2>
            <div className="section1 home_services">
                <div className="cards1">
                    <Card1 title={ll.sSETtitle} text={ll.sSETtext} btn_text={ll.MoreSN} img="/SET_background.png" l="/SET" key="s1"></Card1>
                    <Card1 title={ll.sRoomtitle} text={ll.sRoomtext} btn_text={ll.MoreSN} img="/Room_background.png" l="/Room" key="s2"></Card1>
                    <Card1 title={ll.s86BCtitle} text={ll.s86BCtext} btn_text={ll.MoreSN} img="/86BC_background.png" l="/86Bcard" key="s3"></Card1>
                </div>
            </div>
        </main>
    </>);
}