'use client'
import { Suspense } from "react";
import Link from "next/link"
import Loading from "@/app/loading";
import { useState, type FormEvent } from "react";
import { redirect } from "next/navigation";
import { ll } from "../../lib/languages/language";
export default function Changepassword(){
    const [message, setMessage] = useState(' ')
    async function change(
        event: FormEvent<HTMLFormElement>
    ){
        event.preventDefault()

        const form = event.currentTarget

        const formData = new FormData(form)

        const data = {
            oldp: formData.get('oldp'),
            newp: formData.get('newp'),
        }

        try {
            const response = await fetch('/api/id/changepassword', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            const mes = await response.json()
            setMessage(mes.message)
        } catch (error) {
            console.error(error)
            setMessage('Failed to connect to the server')
        }
    }
        return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">{ll.account.changepassword}</h2>
                        <form onSubmit={change}>
                            <input className="fw4" name="oldp" type="password" placeholder={ll.account.oldpassword}/>
                            <input className="fw4" name="newp" type="password" placeholder={ll.newpassword}/>
                            <p className="fw4">{message}</p>
                            <button className="btn" type="submit">{ll.account.change}</button>
                        </form>
                        <Link className="btn" href='/account/personal-info'>{ll.back}</Link>
                    </div>
                </Suspense>
            </div>
        </>)
}