import { site } from "@/data/site";
import { ContactForm } from "@/components/Sections";
export const metadata={title:"Client Support | Focus Group"};
export default function Support(){return <main className="mx-auto max-w-7xl px-5 py-14 grid gap-10 lg:grid-cols-2"><div><p className="chip">Client Support</p><h1 className="mt-3 text-5xl font-bold">We're here to help.</h1><p className="mt-4 text-slate-700">Call {site.phoneDisplay} or email {site.email}. Our managed services team handles day-to-day support, monitoring and incident response.</p></div><ContactForm/></main>;}
