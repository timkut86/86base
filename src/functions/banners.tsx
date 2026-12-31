"use client"; 
import { useRef, useState, Suspense } from "react";
import Link from "next/link";
import Loading from "@/app/loading";
import { ll } from "../../lib/languages/language";
export default function Banners(){
    let banner_let = useRef(1)
    const [banner_postion, setPosition] = useState({transform: `translateX(${-100 * banner_let.current}%)`})
    function switch_banners1(){
        banner_let.current += 1;
        if (banner_let.current == 4) banner_let.current = 0;
        update()
    }
    function switch_banners2(){
        banner_let.current -= 1;
        if (banner_let.current == -1) banner_let.current = 3;
        update()
    }
    function update(){
        setPosition({transform: `translateX(${-100 * banner_let.current}%)`});
    }
    return(<>
    <Suspense fallback={<Loading/>}>
        <div className="banner-container" id="banner-container">
            <div className="banner_wrapper" id="bw1" style={banner_postion}><div className="banner" id="b1"><img src="/Room/room_logo_light.svg"/><p className="ROOM-m">{ll.ROOMbannertext1}</p><img src="/Room/room_icons_1.png"/><button>{ll.ROOMbannertext2}</button></div></div>
            <div className="banner_wrapper" id="bw2" style={banner_postion}><div className="banner" id="b2"><img src="/logos/logo5.png" className="dt"/><img src="/logos/logo6.png" className="lt"/><h2 className="fw6">A fake "technology company" that provides internet products</h2><Link className="btn" href='/about'>More</Link></div></div>
            <div className="banner_wrapper" id="bw3" style={banner_postion}><div className="banner" id="b3"><h3 className="fw6">{ll._86BCbannertext1}</h3><img src="/86B card/card.svg"/><Link className="btn" href="86Bcard">{ll._86BCbannertext2}</Link></div></div>
            <div className="banner_wrapper" id="bw4" style={banner_postion}><div className="banner" id="b4"><h3 className="SET-title">SETting everything will get better!</h3><Link className="btn" href="SET">Get SET</Link></div></div>
        </div>
        <div className="banner_mn_btns">
            <div className="banner_mn_btn" id="banner_mn_btn_1" onClick={switch_banners2}><div/><img src="/icons/light_theme/Arrow left.svg" className="lt"/><img src="/icons/dark_theme/Arrow left.svg" className="dt"/></div>
            <div className="banner_mn_btn" id="banner_mn_btn_2" onClick={switch_banners1}><div/><img src="/icons/light_theme/Arrow right.svg" className="lt"/><img src="/icons/dark_theme/Arrow right.svg" className="dt"/></div>
        </div>
    </Suspense>
    </>)
}