import type { Metadata } from "next";
import { ll } from "../../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.about + " - 86base",
  description: "",
};
export default function about(){
    return <p className="fw4">coming soon...</p>
}