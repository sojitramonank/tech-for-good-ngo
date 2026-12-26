import type { DashboardData, Opportunity, Outreach } from "./types.ts"
export const SAFE_MONTHLY_BUDGET=100
export const WEEKLY_HOURS=5
export function safeLink(value:string|null|undefined):string|null {try{const u=new URL(value??"");return u.protocol==="https:"&&!u.username&&!u.password?u.toString():null}catch{return null}}
export function monthKey(date:Date|string){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit"}).format(new Date(date))}
export function metrics(d:DashboardData,now=new Date()){return {organizations:d.organizations.length,qualified:d.opportunities.filter(o=>o.status==="qualified").length,drafts:d.outreach.filter(o=>o.state==="drafted"&&!o.sent_at).length,hours:d.projects.filter(p=>p.status==="active").reduce((n,p)=>n+Number(p.weekly_hours??0),0),credits:d.runs.filter(r=>monthKey(r.started_at)===monthKey(now)).reduce((n,r)=>n+Number(r.credits_used??0),0)}}
export function filterOpportunities(d:DashboardData,query:string,status:string,country:string):Opportunity[]{const orgs=new Map(d.organizations.map(o=>[o.id,o]));const q=query.trim().toLowerCase();return d.opportunities.filter(o=>{const org=orgs.get(o.organization_id);return (status==="all"||o.status===status)&&(country==="all"||org?.country===country)&&[o.title,o.description,org?.name,org?.country,org?.cause].some(v=>String(v??"").toLowerCase().includes(q))}).sort((a,b)=>(b.score??-1)-(a.score??-1))}

export const DIRECT_DAILY_LIMIT=3
export function isDirectInquiry(o:Outreach){return !o.draft_id&&Boolean(o.notes?.startsWith("DIRECT_QUEUE_V1"))}
export function outreachDisplayState(o:Outreach){
 if(o.sent_at)return o.state==="replied"?"replied":o.state==="closed"?"closed":"sent"
 if(o.state==="sent"||o.state==="replied")return "unconfirmed"
 if(isDirectInquiry(o)&&o.state==="review")return "queued"
 if(isDirectInquiry(o)&&o.state==="approved")return "reserved"
 return o.state
}
export function dayKey(date:Date|string){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(date))}
export function outreachSummary(d:DashboardData,now=new Date()){
 const day=dayKey(now)
 return {
  queued:d.outreach.filter(o=>outreachDisplayState(o)==="queued").length,
  legacyDrafts:d.outreach.filter(o=>o.draft_id&&!o.sent_at&&o.state==="drafted").length,
  reservedToday:d.runs.filter(r=>r.kind==="direct_send"&&dayKey(r.started_at)===day).length,
  sentToday:d.outreach.filter(o=>isDirectInquiry(o)&&o.sent_at&&dayKey(o.sent_at)===day).length,
 }
}
