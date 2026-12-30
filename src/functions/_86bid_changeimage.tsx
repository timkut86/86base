'use client'

import Loading from "@/app/loading";
import { useEffect, useState, type ChangeEvent, type FormEvent, Suspense } from "react";
import Link from "next/link";
import { ll } from "../../lib/languages/language";

export default function Changeimage(request: any){
    const [file, setFile] = useState<File| null>(null)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const [image, setImage] = useState('')
    useEffect(() => {
        async function load(){
            try{
                const response = await fetch('/api/id/get', {method: 'GET', headers:{'Content-Type': 'application/json'}})
                const data = await response.json()
            }
            catch(e){throw new Error('Error')}
            finally {setLoading(false)}
        }
        load()
    })

    async function handleUpload(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        if (!file) {
            setMessage("Please select an image");
            return;
        }

        const formData = new FormData();

        formData.append("image", file);

        try {
            setMessage("Uploading...");

            const response = await fetch("/api/imageupload", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error);
            }

            setMessage("Image uploaded successfully!");

            setImage(`/api/images/${data.message}`);

            const _fetch = await fetch('/api/id/get', {method: 'GET', headers:{'Content-Type': 'application/json'}})
            const _data = await _fetch.json()

            const final = await fetch('/api/id/avatar', {method: 'POST', body: JSON.stringify({
                path: `/api/images/${data.message}`,
                id: _data.id
            })})

        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        }
    }
    async function setdefaultimage(){
        try{
            const _fetch = await fetch('/api/id/get', {method: 'GET', headers:{'Content-Type': 'application/json'}})
            const _data = await _fetch.json()

            const final = await fetch('/api/id/avatar', {method: 'POST', body: JSON.stringify({
                path: `/icons/profile_default.png`,
                id: _data.id
            })})
            setMessage('set default image')

        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        }
    }

    if(loading) return <Loading/>
    return(<>
            <div className="_86BID_login">
                <Suspense fallback={<Loading/>}>
                    <Link href="/" className="nav_logo"><img src="/logos/86base_logo1.svg"/></Link>
                    <div className="_86BID_login_main">
                        <h2 className="fw5">{ll.changeimage}</h2>
                        <form onSubmit={handleUpload}>
                            <input type="file" accept="image/png, image/jpeg, image/webp" onChange={(event: ChangeEvent<HTMLInputElement>) => setFile(event.target.files?.[0] ?? null)}/>
                            <p className="fw4">{message}</p>
                            <button className="btn" type="submit">{ll.account.change}</button>
                        </form>
                        <button className="btn" onClick={setdefaultimage}>{ll.account.setdefaultimage}</button>
                        <Link className="btn" href='/account/personal-info'>{ll.back}</Link>
                    </div>
                </Suspense>
            </div>
        </>)
}