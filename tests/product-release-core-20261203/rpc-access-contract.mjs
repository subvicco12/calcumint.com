/** Offline-testable assertions; actual authorization is enforced by unchanged SQL/PostgREST. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
export const stateDigest=value=>createHash('sha256').update(value).digest('hex');
export const pendingChecks=Object.freeze(['engine-tests','formula-review','sources','methodology','reverse-solve','visualization-reconciliation','schedule-reconciliation','scenario-reconciliation','sensitivity-validation','entitlement-validation','ux-responsive','performance','security','seo-content','accessibility']);
export function assertCallerClaims(token,userId,role){const claims=JSON.parse(Buffer.from(token.split('.')[1],'base64url'));assert.equal(claims.role,role,'Caller role binding differs');assert.equal(claims.sub??null,userId,'Caller subject binding differs');return {databaseRole:role,subjectBound:true};}
export function assertCreationState(before,after,id,actor,item){
 const old=JSON.parse(before),next=JSON.parse(after);assert.equal(next.length,3);
 for(let i=0;i<3;i++)assert.deepEqual(next[i]?.filter(row=>(i===0?row.id:row.calculator_id)!==id)??[],old[i]??[],'Unrelated synthetic rows changed');
 const catalog=next[0].filter(row=>row.id===id);assert.equal(catalog.length,1);const c=catalog[0];
 assert.equal(c.created_by,actor);assert.equal(c.calculator_key,item.p_calculator_key);assert.equal(c.slug,item.p_slug);assert.equal(c.lifecycle,'draft');assert.equal(c.version,1);assert.equal(c.risk_class,item.p_risk_class);assert.deepEqual(c.metadata,item.p_metadata);
 const qa=next[1].filter(row=>row.calculator_id===id);assert.deepEqual(qa.map(row=>row.check_type).sort(),[...pendingChecks].sort());assert(qa.every(row=>row.status==='pending'));
 const events=next[2].filter(row=>row.calculator_id===id);assert.equal(events.length,1);assert.equal(events[0].actor_id,actor);assert.equal(events[0].event_type,'created');assert.equal(events[0].to_state,'draft');
}
export async function checkDeniedCreation(rpc,rows,item,{callerClass,token},receipts){
 const before=await rows();const response=await rpc('create_catalog_calculator_with_audit',item,token);const after=await rows();
 const unchanged=after===before;receipts.push({callerClass,status:response.status,unchanged,beforeSHA256:stateDigest(before),afterSHA256:stateDigest(after)});
 assert(unchanged,callerClass+': unauthorized catalog/QA/audit mutation; HTTP '+response.status);
 assert([400,401,403].includes(response.status),callerClass+': expected authorization refusal; HTTP '+response.status);
 assert(['P0001','42501','PGRST301','PGRST302','PGRST303'].includes(response.body?.code),callerClass+': unexpected refusal code');
 if(response.body.code==='P0001')assert.equal(response.body.message,'Platform admin permission required',callerClass+': unexpected SQL refusal');
}

export function selectQualificationToken(tokens,ownerToken){assert(tokens.length<=1);const token=tokens.length?tokens[0]:ownerToken;assert(token===null||(typeof token==='string'&&token.length>0),'Explicit caller token missing');return token;}
