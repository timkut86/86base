'use client'

import { ll } from "../../lib/languages/language"

export default function Error(){
    return(<>
        <div className="error">
            <h2 className="fw5">{ll.sorry}</h2>
            <p className="fw4">{ll.anerrorocc}</p>
        </div>
    </>)
}