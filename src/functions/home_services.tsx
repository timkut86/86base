import { Card1 } from "./cards"
import Link from "next/link"
import { ll } from "../../lib/languages/language"
export default function Home_services(){
    return(<>
        <div className="section1 home_services">
            <h2 className="fw6">{ll.Services}</h2>
            <div className="cards1">
                <Card1 title={ll.sSETtitle} text={ll.sSETtext} btn_text={ll.MoreSN} img="/SET_background.png" l="/SET" key="s1"></Card1>
                <Card1 title={ll.sRoomtitle} text={ll.sRoomtext} btn_text={ll.MoreSN} img="/Room_background.png" l="/Room" key="s2"></Card1>
                <Card1 title={ll.s86BCtitle} text={ll.s86BCtext} btn_text={ll.MoreSN} img="/86BC_background.png" l="/86Bcard" key="s3"></Card1>
            </div>
            <Link className="btn fw6" href="services">{ll.MoreSN}</Link>
        </div>
    </>)
}