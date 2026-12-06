'use cache: private'
import Banners from "@/functions/banners";
import Home_services from "@/functions/home_services";
import Home_news from "@/functions/home_news";

export default async function Home() {
  return (<>
    <Banners/>
    <Home_services/>
    <Home_news/>
  </>);
}
