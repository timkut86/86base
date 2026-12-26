import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Terms - 86base",
  description: "",
};
export default function Terms(){
    return(<>
      <div className="termsofuse">
        <h2 className="fw6">Terms of use (updated on december 26 2026)</h2>
        <p className="fw4">1. You are able to use 86base and its services from age 13.</p>
        <p className="fw4">2. 86base uses cookies and never shares only with its services.</p>
        <p className="fw4">3. 86base can see your ID, name, secondname and profile picture. It also can delete/ban your ID.</p>
        <p className="fw4">4. Everyone has the right to change their personal info such as name, second name, profile picture on 86Base ID.</p>
        <p className="fw4">5. Everyone has the right to delete their ID that is delete the account along with its personal info, data, etc, contained within it.</p>
        <p className="fw4">6. 86base anonymously collects diagnostic data of errors.</p>
        <p className="fw4">7. 86base in open-source. You can see the code on https://github.com/timkut86/86base.</p>
      </div>
    </>)
}