import type { Metadata } from "next";
import { ll } from "../../lib/languages/language";
export const metadata: Metadata = {
  title: ll.notfound + " - 86base",
  description: "",
};

import Image from "next/image";

export default function Not_found() {
  return (<>
        <div className="e404">
            <h2 className="fw9">404</h2>
            <p className="fw5">{ll.notfound}</p>
        </div>
  </>);
}
