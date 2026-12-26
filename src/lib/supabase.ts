import {createClient} from "@supabase/supabase-js"
import type {DashboardData} from "./types"
const url=import.meta.env.VITE_SUPABASE_URL
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
export const configured=Boolean(url&&key)
export const supabase=configured?createClient(url,key,{auth:{persistSession:false,autoRefreshToken:true,detectSessionInUrl:false}}):null
async function readAll<T>(view:string):Promise<T[]>{
 if(!supabase)throw new Error("Dashboard configuration is missing.")
 const results:T[]=[]
 for(let from=0;;from+=500){
  const {data,error}=await supabase.from(view).select("*").order("id").range(from,from+499)
  if(error)throw new Error("Unable to load "+view.replace("ngo_","").replaceAll("_"," ")+". "+error.message)
  results.push(...((data??[]) as T[]))
  if((data?.length??0)<500)return results
 }
}
export async function loadDashboard():Promise<DashboardData>{
 const [organizations,opportunities,sources,outreach,projects,runs]=await Promise.all([readAll<DashboardData["organizations"][number]>("ngo_organizations"),readAll<DashboardData["opportunities"][number]>("ngo_opportunities"),readAll<DashboardData["sources"][number]>("ngo_sources"),readAll<DashboardData["outreach"][number]>("ngo_outreach"),readAll<DashboardData["projects"][number]>("ngo_projects"),readAll<DashboardData["runs"][number]>("ngo_automation_runs")])
 return {organizations,opportunities,sources,outreach,projects,runs}
}
