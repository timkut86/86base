import { NextResponse } from "next/server";
import session_data from "../session";

export async function GET(){
    const data = await session_data()
    return NextResponse.json(data)
}