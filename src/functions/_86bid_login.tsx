'use client'
import { Suspense } from "react";
import Link from "next/link"
import Loading from "@/app/loading";
import { useState, type FormEvent } from "react";
import { createSession } from "@/app/api/id/session";
import { redirect } from "next/navigation";
export default function _86BID_login(){
    const [child, setChild] = useState(_86BID_start)
    const [message, setMessage] = useState('')

    async function handleSubmit_signup(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()

        const form = event.currentTarget

        const formData = new FormData(form)

        const session = crypto.randomUUID()

        const data = {
            name: formData.get('name'),
            secondname: formData.get('secondname'),
            password: formData.get('password'),
            session: session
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

            if (!response.ok) {
                setMessage(result.error)
            }
            createSession(session.toString(), result.id.toString())
            redirect('/account/home')
            return result.id

            setMessage('Successfully saved!')
            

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
            }
            createSession(result.user.session.toString(), result.user.id.toString())
            redirect('/account/home')

            setMessage('Successfully saved!')
            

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
                        <form onSubmit={handleSubmit_login}>
                            <input className="fw4" name="id" type="text" placeholder="Your ID"/>
                            <input className="fw4" name="password" type="password" placeholder="Password" style={{marginTop: '0px'}}/>
                            <p className="fw4 fred">Incorrect password</p>
                            <button className="btn" type="submit">Log in</button>
                        </form>
                        <p className="fw4">Don't have an ID?</p>
                        <button className="_86BID_login_main_btn" onClick={setChild_1}>Sign up</button>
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
                        <form onSubmit={handleSubmit_signup}>
                            <input className="fw4" type="text" name="name" placeholder="Your name"/>
                            <input className="fw4" type="text" name="secondname" placeholder="Your second name (Additionally)" style={{marginTop: '-8px'}}/>
                            <input className="fw4" type="text" name="password" placeholder="Password" style={{marginTop: '0px'}}/>
                            <button className="btn" type="submit">Create</button>
                        </form>
                        <p className="fw4">Alredy have an ID?</p>
                        <button className="_86BID_login_main_btn" onClick={setChild_2}>Log in</button>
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