import {assertCallerClaims,assertCreationState,checkDeniedCreation,checkDeniedOperation,stateDigest,selectQualificationToken,assertCallerRefusal} from './rpc-access-contract.mjs';
import {qualifyPositivePublication,readQualificationRpcResponse,assertVoidRpcSuccess} from './positive-publication.mjs';
/** Synthetic disposable fixtures only; no production client or publication. */
import assert from 'node:assert/strict';
export async function seedCoreFixture(db){
 const signup=async name=>{const r=await fetch(db.url+'/auth/v1/signup',{method:'POST',headers:{apikey:db.anonKey,'Content-Type':'application/json'},body:JSON.stringify({email:name+'@example.invalid',password:'Synthetic-fixture-pass-123!'})});assert.equal(r.status,200,'Synthetic signup failed');return r.json();};
 const owner=await signup('core-owner'),reviewer=await signup('core-reviewer'),outsider=await signup('core-outsider');
 for(const user of [owner,reviewer,outsider])assert.match(user.user.id,/^[0-9a-f-]{36}$/);
 await db.sql(`INSERT INTO public.platform_admins(user_id,role) VALUES('${owner.user.id}','owner'),('${reviewer.user.id}','reviewer');BEGIN;SET LOCAL session_replication_role=replica;INSERT INTO public.calculator_catalog_admin(calculator_key,slug,title,category,risk_class,lifecycle,metadata,created_by) SELECT 'live-sentinel-'||g,'live-sentinel-'||g,'Synthetic published sentinel','Testing','standard','published','{"rulePackRequired":false}'::jsonb,'${owner.user.id}' FROM generate_series(1,209) g;COMMIT;`);
 return {owner,reviewer,outsider};
}
export async function qualifyCoreRuntime(db,{owner,reviewer,outsider},checks){
 const rpc=async(name,args,...tokens)=>{const token=selectQualificationToken(tokens,owner.access_token);const r=await fetch(db.url+'/rest/v1/rpc/'+name,{method:'POST',headers:{...(token===null?{}:{Authorization:'Bearer '+token}),apikey:db.anonKey,'Content-Type':'application/json'},body:JSON.stringify(args)});return readQualificationRpcResponse(r);};
 await db.sql("NOTIFY pgrst, 'reload schema';");
 const item={p_calculator_key:'synthetic-core',p_slug:'synthetic-core',p_title:'Synthetic core test',p_category:'Testing',p_risk_class:'standard',p_metadata:{rulePackRequired:false}};
 const rows=()=>db.sql("SELECT jsonb_build_array((SELECT jsonb_agg(to_jsonb(c) ORDER BY id) FROM public.calculator_catalog_admin c),(SELECT jsonb_agg(to_jsonb(q) ORDER BY id) FROM public.calculator_qa_checks q),(SELECT jsonb_agg(to_jsonb(e) ORDER BY id) FROM public.calculator_review_events e));");
 const sentinels=()=>db.sql("SELECT jsonb_agg(to_jsonb(c) ORDER BY id) FROM public.calculator_catalog_admin c WHERE calculator_key LIKE 'live-sentinel-%';"),before=await sentinels();
 const receipts=db.authorizationReceipts=[];
 for(let i=0;i<100;i++){
  const pre=await rows(),r=await rpc('create_catalog_calculator_with_audit',item,outsider.access_token),post=await rows();
  receipts.push({callerClass:'outsider-cache-readiness',status:r.status,unchanged:post===pre,beforeSHA256:stateDigest(pre),afterSHA256:stateDigest(post)});
  assert.equal(post,pre,'Outsider cache readiness mutated rows; HTTP '+r.status);
  if(r.status!==404){assertCallerRefusal('create_catalog_calculator_with_audit','outsider-cache-readiness',r);break;}assert(r.body?.code==='PGRST202','Unexpected RPC cache readiness response');
  assert(i<99,'RPC cache readiness');await new Promise(r=>setTimeout(r,50));
 }

 for(const [actor,platformRole] of [[owner,'owner'],[reviewer,'reviewer'],[outsider,null]]){
  assertCallerClaims(actor.access_token,actor.user.id,'authenticated');
  const observed=JSON.parse(await db.sql(`SELECT coalesce(json_agg(json_build_object('role',role,'active',active)),'[]'::json) FROM public.platform_admins WHERE user_id='${actor.user.id}';`));
  assert.deepEqual(observed,platformRole?[{role:platformRole,active:true}]:[]);
 }
 assertCallerClaims(db.anonKey,null,'anon');
 const denied=[{callerClass:'outsider',token:outsider.access_token},{callerClass:'anonymous',token:db.anonKey},{callerClass:'missing',token:null},{callerClass:'malformed',token:'malformed-disposable-token'}];
 const invalid=db.qualificationRefusalTokens(outsider.user.id);
 denied.push({callerClass:'expired',token:invalid.expired},{callerClass:'role-mismatched',token:invalid.roleMismatched});
 for(const caller of denied)await checkDeniedCreation(rpc,rows,item,caller,receipts);
 // Reviewers are intentionally authorized to create drafts by the retained RPC
 // AND catalog/QA/audit RLS. This is not publication or QA-adoption authority.
 const reviewerItem={...item,p_calculator_key:'synthetic-reviewer-created',p_slug:'synthetic-reviewer-created'};
 const reviewerBefore=await rows(),reviewerCreated=await rpc('create_catalog_calculator_with_audit',reviewerItem,reviewer.access_token),reviewerAfter=await rows();
 receipts.push({callerClass:'reviewer',tokenClaimRole:'authenticated',platformRole:'reviewer',status:reviewerCreated.status,beforeSHA256:stateDigest(reviewerBefore),afterSHA256:stateDigest(reviewerAfter)});
 assert.equal(reviewerCreated.status,200,'Reviewer draft creation HTTP '+reviewerCreated.status);assert.match(reviewerCreated.body,/^[0-9a-f-]{36}$/);
 assertCreationState(reviewerBefore,reviewerAfter,reviewerCreated.body,reviewer.user.id,reviewerItem);receipts.at(-1).catalogQaAuditVerified=true;
 const ownerBefore=await rows(),created=await rpc('create_catalog_calculator_with_audit',item),ownerAfter=await rows();
 receipts.push({callerClass:'owner',tokenClaimRole:'authenticated',platformRole:'owner',status:created.status,beforeSHA256:stateDigest(ownerBefore),afterSHA256:stateDigest(ownerAfter)});assert.equal(created.status,200,'Owner draft creation HTTP '+created.status);const id=created.body;assert.match(id,/^[0-9a-f-]{36}$/);
 assertCreationState(ownerBefore,ownerAfter,id,owner.user.id,item);receipts.at(-1).catalogQaAuditVerified=true;
 const operations=[['create_catalog_calculator_with_audit',{...item,p_calculator_key:'audit-failure',p_slug:'audit-failure'}],['assign_calculator_reviewer',{p_calculator_id:id,p_reviewer_id:reviewer.user.id}],['record_calculator_qa_decision',{p_calculator_id:id,p_check_type:'engine-tests',p_status:'passed',p_details:'Synthetic only'}],['transition_calculator_with_audit',{p_calculator_id:id,p_expected_lifecycle:'draft',p_target_lifecycle:'review'}]];
 await db.sql("CREATE FUNCTION public.core_audit_failure() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'Synthetic core audit failure'; END $$;CREATE TRIGGER core_audit_failure BEFORE INSERT ON public.calculator_review_events FOR EACH ROW EXECUTE FUNCTION public.core_audit_failure();");
 for(const[name,args]of operations)await checkDeniedOperation(rpc,rows,name,args,{callerClass:'audit-owner',token:owner.access_token},receipts);
 await db.sql('DROP TRIGGER core_audit_failure ON public.calculator_review_events;DROP FUNCTION public.core_audit_failure();');
 for(const[name,args]of operations.slice(1)){const r=await rpc(name,args);assertVoidRpcSuccess(r,name+' failed');}
 const pre=await rows();await checkDeniedOperation(rpc,rows,'transition_calculator_with_audit',{p_calculator_id:id,p_expected_lifecycle:'draft',p_target_lifecycle:'review'},{callerClass:'stale-owner',token:owner.access_token},receipts);assert.equal(await rows(),pre);
 for(const caller of [{callerClass:'outsider',token:outsider.access_token},{callerClass:'anonymous',token:db.anonKey}])for(const[name,args]of [
  ['assign_calculator_reviewer',{p_calculator_id:id,p_reviewer_id:reviewer.user.id}],
  ['record_calculator_qa_decision',{p_calculator_id:id,p_check_type:'engine-tests',p_status:'passed',p_details:'Synthetic only'}],
  ['transition_calculator_with_audit',{p_calculator_id:id,p_expected_lifecycle:'review',p_target_lifecycle:'certified'}],
 ])await checkDeniedOperation(rpc,rows,name,args,caller,receipts);
 assert.equal(await rows(),pre);assert.equal(await sentinels(),before);
 const publication=await qualifyPositivePublication(db,{owner,reviewer,outsider},id,rpc,rows,sentinels,before,checks);
 checks.push('Genuine JWT four ordinary RPC journeys, anon/outsider denial, stale transition refusal and four injected audit failures roll back rows;209 synthetic published tuples preserved');
 return {...publication,accessControl:receipts};
}
