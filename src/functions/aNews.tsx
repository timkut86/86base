'use client'
export const instant = false
import Error from "@/app/error"
import Loading from "@/app/loading"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { formatToTimeZone } from "../../lib/converters/date"
import Link from "next/link"
export default function _aNews(){
    const params = useParams<{ id: string }>()
    const id = params.id
    const [loading, setLoading] = useState(true)
    const [failed, setFailed] = useState(false)
    const [text, setText] = useState('')
    const [title, setTitle] = useState('')
    const [image, setImage] = useState('')
    const [time, setTime] = useState('')
    useEffect(()=>{
        async function load(){
            try{
                const response = await fetch('/api/getnews', {method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({id: id})})
                const data = await response.json()
                setTitle(data.title)
                setText(data.text)
                setImage(data.image)
                setTime(formatToTimeZone(data.time))
            }
            catch(e){
                setFailed(true)
            }
            finally{setLoading(false)}
        }
        load()
    })
    if(loading) return <Loading/>
    if(failed) return <Error/>
    return(<>
        <div className="aNews">
            <h2 className="fw6">{title}</h2>
            <img src={image} alt={title} />
            <p className="fw4">{text}</p>
            <p className="fw4 date">{time}</p>
            <Link href='/news' className="btn">Back</Link>
        </div>
    </>)
}