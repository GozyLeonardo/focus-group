export const dynamic="force-dynamic"; export const revalidate=0;
import { site } from "@/data/site"; import Link from "next/link";
export default async function Svc({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const s=site.services.find(x=>x.slug===slug)??site.services[0]; return <main className="mx-auto max-w-5xl px-5 py-14"><p className="chip">Service</p><h1 className="mt-3 text-5xl font-bold">{s.name}</h1><p className="mt-4 text-slate-700">{s.desc}</p><Link href="/contact" className="btn-primary mt-6">Request this service</Link></main>;}
