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
const permissionMessages=Object.freeze({create_catalog_calculator_with_audit:'Platform admin permission required',assign_calculator_reviewer:'Admin permission required',record_calculator_qa_decision:'Reviewer permission required',transition_calculator_with_audit:'Platform admin required'});
function refusalProfile(operation,callerClass){
 assert(Object.hasOwn(permissionMessages,operation),'Unknown qualification operation');
 if(callerClass==='outsider'||callerClass==='outsider-cache-readiness')return {statuses:[400],codes:['P0001'],message:permissionMessages[operation]};
 if(['anonymous','role-mismatched'].includes(callerClass))return {statuses:[401,403],codes:['42501']};
 if(callerClass==='missing')return {statuses:[401],codes:['42501']};
 if(callerClass==='expired')return {statuses:[401],codes:['PGRST301','PGRST303'],message:'JWT expired'};
 if(callerClass==='malformed')return {statuses:[401],codes:['PGRST301'],notMessage:'JWT expired'};
 if(callerClass==='audit-owner')return {statuses:[400],codes:['P0001'],message:'Synthetic core audit failure'};
 assert.equal(operation,'transition_calculator_with_audit','Caller refusal is not applicable to this operation');
 if(callerClass==='reviewer')return {statuses:[400],codes:['P0001'],message:'Reviewer cannot publish calculators'};
 if(callerClass==='stale-owner')return {statuses:[400],codes:['P0001'],message:'Calculator lifecycle changed concurrently or was not found'};
 if(callerClass==='publication-audit-owner')return {statuses:[400],codes:['P0001'],message:'Synthetic publication audit failure'};
 assert.fail('Unknown qualification caller class');
}
export async function checkDeniedOperation(rpc,rows,operation,args,{callerClass,token},receipts){
 refusalProfile(operation,callerClass);const before=await rows();let response,transportFailed=false;
 try{response=await rpc(operation,args,token);}catch{transportFailed=true;}
 // Observe row invariance even on unexpected success or ambiguous transport failure.
 const after=await rows(),unchanged=after===before,status=response?.status??null;
 receipts.push({operation,callerClass,status,unchanged,transportFailed,beforeSHA256:stateDigest(before),afterSHA256:stateDigest(after)});
 assert(unchanged,callerClass+': unauthorized catalog/QA/audit mutation; HTTP '+status);
 assert(!transportFailed,callerClass+': transport failure is not refusal evidence');
 assertCallerRefusal(operation,callerClass,response);
 return response;
}
export const checkDeniedCreation=(rpc,rows,item,caller,receipts)=>checkDeniedOperation(rpc,rows,'create_catalog_calculator_with_audit',item,caller,receipts);

export function selectQualificationToken(tokens,ownerToken){assert(tokens.length<=1);const token=tokens.length?tokens[0]:ownerToken;assert(token===null||(typeof token==='string'&&token.length>0),'Explicit caller token missing');return token;}

export function assertCallerRefusal(operation,callerClass,response){
 const expected=refusalProfile(operation,callerClass);
 assert(expected.statuses.includes(response.status),callerClass+': wrong refusal status; HTTP '+response.status);
 assert(expected.codes.includes(response.body?.code),callerClass+': wrong refusal category');
 if(expected.message)assert(response.body?.message===expected.message,callerClass+': wrong refusal reason');
 if(expected.notMessage)assert(typeof response.body?.message==='string'&&response.body.message.length>0&&response.body.message!==expected.notMessage,callerClass+': wrong refusal reason');
}
