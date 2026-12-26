import test from "node:test"
import assert from "node:assert/strict"
import {safeLink,metrics,filterOpportunities,outreachSummary,outreachDisplayState} from "../src/lib/metrics.ts"
import type {DashboardData} from "../src/lib/types.ts"
const data:DashboardData={organizations:[{id:"a",name:"Example Foundation",country:"India",city:null,website:null,cause:"Animals",verification_status:"review",notes:null,checked_at:null}],opportunities:[{id:"b",organization_id:"a",title:"Website developer",description:"React",status:"qualified",evidence_type:null,source_url:"https://example.org",application_url:null,hours_min:2,hours_max:4,remote_eligibility:"global",score:94,score_reason:null,end_date:null,checked_at:null}],sources:[],outreach:[],projects:[],runs:[]}
test("rejects executable and non-HTTPS links",()=>{assert.equal(safeLink("javascript:alert(1)"),null);assert.equal(safeLink("https://user:pass@example.com"),null);assert.equal(safeLink("https://example.org"),"https://example.org/")})
test("search by organization, skill and country",()=>{assert.equal(filterOpportunities(data,"React","qualified","India").length,1);assert.equal(filterOpportunities(data,"foundation","all","all").length,1);assert.equal(filterOpportunities(data,"","hold","all").length,0)})
test("metrics count only qualified and active records",()=>{assert.deepEqual(metrics(data),{organizations:1,qualified:1,drafts:0,hours:0,credits:0})})

test("direct queue, reservation, confirmed send and legacy drafts stay distinct",()=>{
 const base={id:"x",opportunity_id:"b",subject:"Volunteer inquiry",body:"Hello",state:"review",draft_id:null,thread_id:null,approved_at:null,sent_at:null,followup_count:0,notes:"DIRECT_QUEUE_V1",created_at:"2026-12-28T00:00:00Z"}
 const legacy={...base,id:"legacy",state:"drafted",draft_id:"legacy-id",notes:null}
 const reserved={...base,id:"reserved",state:"approved",approved_at:"2026-12-28T00:00:00Z"}
 const sent={...reserved,id:"sent",state:"sent",sent_at:"2026-12-28T01:00:00Z"}
 assert.equal(outreachDisplayState(base),"queued")
 assert.equal(outreachDisplayState(reserved),"reserved")
 assert.equal(outreachDisplayState(legacy),"drafted")
 assert.equal(outreachDisplayState(sent),"sent")
 assert.equal(outreachDisplayState({...reserved,state:"sent"}),"unconfirmed")
 const run={id:"r",kind:"direct_send",status:"running",started_at:"2026-12-28T00:00:00Z",ended_at:null,discovered:0,qualified:0,credits_used:0,notes:null}
 const d={...data,outreach:[base,legacy,reserved,sent],runs:[run,{...run,id:"old",started_at:"2026-12-27T00:00:00Z"},{...run,id:"research",kind:"research"}]}
 assert.deepEqual(outreachSummary(d,new Date("2026-12-28T05:00:00Z")),{queued:1,legacyDrafts:1,reservedToday:1,sentToday:1})
 assert.equal(outreachSummary(d,new Date("2026-12-28T20:00:00Z")).reservedToday,0)
})
