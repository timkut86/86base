import session_data from "../session";

export default async function GET(request: any){
    const data = await session_data()
    return data
}