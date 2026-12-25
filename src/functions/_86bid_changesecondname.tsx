'use client'
import { Suspense } from "react";
import Link from "next/link"
import Loading from "@/app/loading";
import { useState, type FormEvent } from "react";
import { redirect } from "next/navigation";
import { ll } from "../../lib/languages/language";
export default function Changesecondname(){
    const [message, setMessage] = useState(' ')
    async function rename(
        event: FormEvent<HTMLFormElement>
    ){
        event.preventDefault()

        const form = event.currentTarget

        const formData = new FormData(form)

        const data = {
            name: formData.get('name'),
        }

        try {
            const response = await fetch('/api/id/changesecondname', {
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
                        <h2 className="fw5">{ll.account.changesecondname}</h2>
                        <form onSubmit={rename}>
                            <input className="fw4" name="name" type="text" placeholder={ll.account.newsecondname}/>
                            <p className="fw4">{message}</p>
                            <button className="btn" type="submit">{ll.account.change}</button>
                        </form>
                        <Link className="btn" href='/account/personal-info'>{ll.back}</Link>
                    </div>
                </Suspense>
            </div>
        </>)
}