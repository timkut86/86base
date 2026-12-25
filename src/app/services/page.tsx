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
            <h2 className="fw5 title">{ll.Services}</h2>
            <div className="section1 home_services">
                <div className="cards1">
                    <div className="card1 home_service">{<Card1 title={ll.sSETtitle} text={ll.sSETtext} btn_text={ll.MoreSN} img="/SET_background.png" l="SET"></Card1>}</div>
                    <div className="card1 home_service">{<Card1 title={ll.sRoomtitle} text={ll.sRoomtext} btn_text={ll.MoreSN} img="/Room_background.png" l="Room"></Card1>}</div>
                    <div className="card1 home_service">{<Card1 title={ll.s86BCtitle} text={ll.s86BCtext} btn_text={ll.MoreSN} img="/86BC_background.png" l="86Bcard"></Card1>}</div>
                </div>
            </div>
        </main>
    </>);
}