'use client'
import { Suspense } from "react";
import Link from "next/link"
import Loading from "@/app/loading";
import { useState } from "react";
export default function _86BID_login(){
    const [child, setChild] = useState(_86BID_start)
    return child
    function setChild_1(){
        setChild(_86BID_signup_page)
    }
    function setChild_2(){
        setChild(_86BID_login_page)
    }
    function _86BID_start(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main _86BID_login_main_s">
                        <h2 className="fw5">86BID</h2>
                        <p className="fw4">You must have 86BID to use 86B services</p>
                        <div className="_86BID_login_main_s_btns">
                            <button className="btn" onClick={setChild_1}>Sign up</button>
                            <button className="btn" onClick={setChild_2}>Log in</button>
                        </div>
                    </div>
                </Suspense>
            </div>
        </>)
    }
    function _86BID_login_page(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">Log in</h2>
                        <input className="fw4" type="text" placeholder="Your ID"/>
                        <p className="fw4">Don't have an ID?</p>
                        <button className="_86BID_login_main_btn" onClick={setChild_1}>Sign up</button>
                        <button className="btn">Next</button>
                    </div>
                </Suspense>
            </div>
        </>)
    }
    function _86BID_signup_page(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">Sign up</h2>
                        <p className="fw4">What's your name</p>
                        <input className="fw4" type="text" placeholder="Your name"/>
                        <input className="fw4" type="text" placeholder="Your second name (Additionally)" style={{marginTop: '-8px'}}/>
                        <p className="fw4">Alredy have an ID?</p>
                        <button className="_86BID_login_main_btn" onClick={setChild_2}>Log in</button>
                        <button className="btn">Next</button>
                    </div>
                </Suspense>
            </div>
        </>)
    }
    function _86BID_password_page1(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">Create your password</h2>
                        <input className="fw4" type="text" placeholder="Password" style={{marginTop: '0px'}}/>
                        <input className="fw4" type="text" placeholder="Confirn password" style={{marginTop: '-8px'}}/>
                        <button className="btn">Next</button>
                    </div>
                </Suspense>
            </div>
        </>)
    }
    function _86BID_password_page2(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">Enter your password</h2>
                        <input className="fw4" type="text" placeholder="Password" style={{marginTop: '0px'}}/>
                        <p className="fw4 fred">Incorrect password</p>
                        <button className="btn">Next</button>
                    </div>
                </Suspense>
            </div>
        </>)
    }
    function _86BID_created(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">Your ID created successfully</h2>
                        <p className="fw4">Here's your ID:</p>
                        <p className="fw4 it">1234567890</p>
                        <p className="fw4">Save the ID!</p>
                        <button className="btn">Next</button>
                    </div>
                </Suspense>
            </div>
        </>)
    }
}