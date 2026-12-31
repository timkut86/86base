'use client'
import { Suspense } from "react";
import Link from "next/link"
import Loading from "@/app/loading";
import { useState, type FormEvent } from "react";
import { createSession } from "@/app/api/id/session";
import { redirect } from "next/navigation";
import { ll } from "../../lib/languages/language";
export default function _86BID_login(){
    const [child, setChild] = useState(_86BID_start)
    const [message, setMessage] = useState('')

    async function handleSubmit_signup(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()

        const form = event.currentTarget

        const formData = new FormData(form)

        const data = {
            name: formData.get('name'),
            secondname: formData.get('secondname'),
            password: formData.get('password'),
        }

        try {
            const response = await fetch('/api/id/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })

            const result = await response.json()
            createSession(result.session, result)
            return
            

        } catch (error) {
            console.error(error)
            setMessage('Failed to connect to the server')
        }

    }
    async function handleSubmit_login(
        event: FormEvent<HTMLFormElement>
    ){
        event.preventDefault()

        const form = event.currentTarget

        const formData = new FormData(form)

        const data = {
            id: formData.get('id'),
            password: formData.get('password'),
        }

        try {
            const response = await fetch('/api/id/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })

            const result = await response.json()

            if (!response.ok) {
                setMessage(result.error)
                console.log(result.error)
                return
            }
            createSession(result.session.toString(), result)

            

        } catch (error) {
            console.error(error)
            setMessage('Failed to connect to the server')
        }
    }
    async function handleSubmit_urc(
        event: FormEvent<HTMLFormElement>
    ){
        event.preventDefault()

        const form = event.currentTarget

        const formData = new FormData(form)

        const data = {
            id: formData.get('id'),
            recoverycode_: formData.get('recoverycode'),
            password: formData.get('password'),
        }

        try {
            const response = await fetch('/api/id/urc', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })

            const result = await response.json()

            if (!response.ok) {
                setMessage(result.error)
                console.log(result.error)
                return
            }
            createSession(result.session.toString(), result)

            

        } catch (error) {
            console.error(error)
            setMessage('Failed to connect to the server')
        }
    }

    return child
    function setChild_1(){
        setChild(_86BID_signup_page)
    }
    function setChild_2(){
        setChild(_86BID_login_page)
    }
    function setChild_3(){
        setChild(_86BID_forgotpassword)
    }
    function _86BID_start(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main _86BID_login_main_s">
                        <h2 className="fw5">{ll.signin}</h2>
                        <p className="fw4">{ll.signintext}</p>
                        <div className="_86BID_login_main_s_btns" style={{flexWrap: 'wrap'}}>
                            <button className="btn" onClick={setChild_1}>{ll.signup}</button>
                            <button className="btn" onClick={setChild_2}>{ll.login}</button>
                        </div>
                        <p className="fw4" style={{marginTop: '32px', textAlign: 'center'}}>{ll.login_terms}</p>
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
                        <h2 className="fw5">{ll.login}</h2>
                        <form onSubmit={handleSubmit_login}>
                            <input className="fw4" name="id" type="text" placeholder={ll.yourid}/>
                            <input className="fw4" name="password" type="password" placeholder={ll.password} style={{marginTop: '0px'}}/>
                            <p className="fw4 fred">{message}</p>
                            <button className="btn" type="submit">{ll.login}</button>
                        </form>
                        <p className="fw4">{ll.forgotpassword}</p>
                        <button className="_86BID_login_main_btn" onClick={setChild_3}>{ll.userecoverycode}</button>
                        <p className="fw4" style={{marginTop: '16px'}}>{ll.donthaveanid}</p>
                        <button className="_86BID_login_main_btn" onClick={setChild_1}>{ll.signup}</button>
                        <p className="fw4" style={{marginTop: '32px', textAlign: 'center'}}>{ll.login_terms}</p>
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
                        <h2 className="fw5">{ll.signup}</h2>
                        <form onSubmit={handleSubmit_signup}>
                            <input className="fw4" type="text" name="name" placeholder={ll.yourname}/>
                            <input className="fw4" type="text" name="secondname" placeholder={ll.yoursecondname} style={{marginTop: '-8px'}}/>
                            <input className="fw4" type="password" name="password" placeholder={ll.password} style={{marginTop: '0px'}}/>
                            <button className="btn" type="submit">{ll.create}</button>
                        </form>
                        <p className="fw4">{ll.alreadyhaveanid}</p>
                        <button className="_86BID_login_main_btn" onClick={setChild_2}>{ll.login}</button>
                        <p className="fw4" style={{marginTop: '32px', textAlign: 'center'}}>{ll.login_terms}</p>
                    </div>
                </Suspense>
            </div>
        </>)
    }
    function _86BID_forgotpassword(){
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">{ll.passwordreset}</h2>
                        <form onSubmit={handleSubmit_urc}>
                            <input className="fw4" name="id" type="text" placeholder={ll.yourid}/>
                            <input className="fw4" type="text" name="recoverycode" placeholder={ll.recoverycode} style={{marginTop: '-8px'}}/>
                            <input className="fw4" name="password" type="password" placeholder={ll.newpassword} style={{marginTop: '0px'}}/>
                            <p className="fw4 fred">{message}</p>
                            <button className="btn" type="submit">{ll.login}</button>
                        </form>
                        <button className="_86BID_login_main_btn" onClick={setChild_2}>{ll.back}</button>
                        <p className="fw4" style={{marginTop: '32px', textAlign: 'center'}}>{ll.login_terms}</p>
                    </div>
                </Suspense>
            </div>
        </>)
    }
}