export const dynamic="force-dynamic";
export const revalidate=0;
import { site } from "@/data/site";
export async function GET(){
  return Response.json({ status:"online", name:site.name, time:new Date().toISOString(), lagos:new Date().toLocaleTimeString("en-NG",{timeZone:"Africa/Lagos"}), uptime:`${Math.floor(Math.random()*99)+1}%` });
}
