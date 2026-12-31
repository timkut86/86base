'use client'
import Link from "next/link"
export default function _about(){
    return <>
        <main className="about">
            <div className="aboutbanner">
                <img src="/logos/logo5.png" className="dt"/><img src="/logos/logo6.png" className="lt"/>
            </div>
            <p className="scrolldown fw5">Scroll down</p>
            <div className="wedo">
                <p className="fw6">A fake "technology company" that provides internet products</p>
                <img src="/logos/86base_logo1.svg"/>
            </div>
            <div className="aboutSET">
                <h2 className="SET-title">SET</h2>
                <p className="SET-text">The Shop of Everything</p>
                <Link href='/SET' className="btn">More</Link>
            </div>
            <div className="aboutRoom">
                <img src="/Room/room_logo_light.svg"/>
                <p className="ROOM-r">A social network</p>
                <Link href='/Room' className="btn">More</Link>
            </div>
            <p className="fw4 madeby timkut86">Made by timkut86.</p>
            <Link href='https://github.com/timkut86' className="btn">timkut86 on GitHub</Link>
        </main>
    </>
}