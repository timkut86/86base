import { Card1 } from "./cards"
import Link from "next/link"
export default function Home_services(){
    return(<>
        <div className="section1 home_services">
            <h2 className="fw5">Services</h2>
            <div className="cards1">
                <div className="card1 home_service">{<Card1 title="The SET" text="Buy high-quality products by oficial manufacturers. (new big update coming soon)" btn_text="More" img="/SET_background.png" l="SET"></Card1>}</div>
                <div className="card1 home_service">{<Card1 title="Room" text="Share your moments. (coming soon)" btn_text="More" img="/Room_background.png" l="Room"></Card1>}</div>
                <div className="card1 home_service">{<Card1 title="86B card" text="Your private card for shopping on the SET. (coming soon)" btn_text="More" img="/86BC_background.png" l="86Bcard"></Card1>}</div>
            </div>
            <Link className="btn fw6" href="services">More</Link>
        </div>
    </>)
}