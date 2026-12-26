import test from "node:test"
import assert from "node:assert/strict"
import {safeLink,metrics,filterOpportunities} from "../src/lib/metrics.ts"
import type {DashboardData} from "../src/lib/types.ts"
const data:DashboardData={organizations:[{id:"a",name:"Example Foundation",country:"India",city:null,website:null,cause:"Animals",verification_status:"review",notes:null,checked_at:null}],opportunities:[{id:"b",organization_id:"a",title:"Website developer",description:"React",status:"qualified",evidence_type:null,source_url:"https://example.org",application_url:null,hours_min:2,hours_max:4,remote_eligibility:"global",score:94,score_reason:null,end_date:null,checked_at:null}],sources:[],outreach:[],projects:[],runs:[]}
test("rejects executable and non-HTTPS links",()=>{assert.equal(safeLink("javascript:alert(1)"),null);assert.equal(safeLink("https://user:pass@example.com"),null);assert.equal(safeLink("https://example.org"),"https://example.org/")})
test("search by organization, skill and country",()=>{assert.equal(filterOpportunities(data,"React","qualified","India").length,1);assert.equal(filterOpportunities(data,"foundation","all","all").length,1);assert.equal(filterOpportunities(data,"","hold","all").length,0)})
test("metrics count only qualified and active records",()=>{assert.deepEqual(metrics(data),{organizations:1,qualified:1,drafts:0,hours:0,credits:0})})
