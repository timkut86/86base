import type { Metadata } from "next";
import { ll } from "../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.about + " - 86base",
  description: `A fake "technology company" that provides internet products`,
};
import _about from "@/functions/about";
export default function about(){
    return <_about/>
}