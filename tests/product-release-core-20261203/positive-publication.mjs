import {checkDeniedOperation} from './rpc-access-contract.mjs';
/** Qualification-only synthetic lifecycle. No production client, direct catalog update, or approval authority. */
import assert from 'node:assert/strict';
export async function readQualificationRpcResponse(response){const text=await response.text();return {status:response.status,body:text?JSON.parse(text):null};}
export function assertVoidRpcSuccess(response,message){assert([200,204].includes(response.status),message);}
const required=['engine-tests','formula-review','sources','methodology','reverse-solve','visualization-reconciliation','schedule-reconciliation','scenario-reconciliation','sensitivity-validation','entitlement-validation','ux-responsive','performance','security','seo-content','accessibility'];
export async function publicationManifest(db){
 const r=await fetch(db.url+'/rest/v1/rpc/list_published_calculator_manifest',{method:'POST',headers:{Authorization:'Bearer '+db.anonKey,apikey:db.anonKey,'Content-Type':'application/json'},body:'{}'});assert.equal(r.status,200,'Anonymous authoritative manifest failed');return r.json();
}
export async function qualifyPositivePublication(db,{owner,reviewer,outsider},id,rpc,rows,sentinels,originalSentinels,checks){
 const denialReceipts=db.authorizationReceipts??=[];
 const deny=(args,callerClass,token)=>checkDeniedOperation(rpc,rows,'transition_calculator_with_audit',args,{callerClass,token},denialReceipts);
 const before=await publicationManifest(db);assert.equal(before.length,209);assert(before.every(row=>row.calculator_key.startsWith('live-sentinel-')));
 const actor=JSON.parse(await db.sql(`SELECT json_build_object('user_id',user_id,'role',role,'active',active) FROM public.platform_admins WHERE user_id='${owner.user.id}';`));assert.deepEqual(actor,{user_id:owner.user.id,role:'owner',active:true});
 const evidence=await fetch(db.url+'/rest/v1/calculator_source_evidence',{method:'POST',headers:{Authorization:'Bearer '+owner.access_token,apikey:db.anonKey,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({calculator_id:id,label:'Synthetic disposable qualification source; not calculator certification',url:'https://example.invalid/synthetic-publication',reviewed_by:owner.user.id})});assert.equal(evidence.status,201,'Synthetic reviewed source insert refused');
 for(const check of required){const r=await rpc('record_calculator_qa_decision',{p_calculator_id:id,p_check_type:check,p_status:'passed',p_details:'Synthetic disposable fixture evidence only; not actual calculator QA approval.'},reviewer.access_token);assertVoidRpcSuccess(r,'Synthetic QA preparation refused: '+check);}
 let r=await rpc('transition_calculator_with_audit',{p_calculator_id:id,p_expected_lifecycle:'review',p_target_lifecycle:'certified'});assertVoidRpcSuccess(r,'Audited synthetic review→certified refused');
 assert.equal(await db.sql(`SELECT lifecycle FROM public.calculator_catalog_admin WHERE id='${id}';`),'certified');
 const args={p_calculator_id:id,p_expected_lifecycle:'certified',p_target_lifecycle:'published'},certifiedRows=await rows();
 // A permitted edge with an incorrect actual predecessor must still refuse.
 r=await deny({p_calculator_id:id,p_expected_lifecycle:'published',p_target_lifecycle:'review'},'stale-owner',owner.access_token);assert.equal(await rows(),certifiedRows);
 for(const[callerClass,token]of [['reviewer',reviewer.access_token],['outsider',outsider.access_token],['anonymous',db.anonKey]]){await deny(args,callerClass,token);assert.equal(await rows(),certifiedRows);}
 assert.deepEqual(await publicationManifest(db),before);
 await db.sql("CREATE FUNCTION public.core_publication_audit_failure() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.event_type='lifecycle-transition' AND NEW.to_state='published' THEN RAISE EXCEPTION 'Synthetic publication audit failure'; END IF;RETURN NEW;END $$;CREATE TRIGGER core_publication_audit_failure BEFORE INSERT ON public.calculator_review_events FOR EACH ROW EXECUTE FUNCTION public.core_publication_audit_failure();");
 try{r=await deny(args,'publication-audit-owner',owner.access_token);assert.equal(await rows(),certifiedRows);assert.deepEqual(await publicationManifest(db),before);}finally{await db.sql('DROP TRIGGER core_publication_audit_failure ON public.calculator_review_events;DROP FUNCTION public.core_publication_audit_failure();');}
 r=await rpc('transition_calculator_with_audit',args);assertVoidRpcSuccess(r,'Audited synthetic certified→published refused');
 const events=JSON.parse(await db.sql(`SELECT json_agg(json_build_object('actor_id',actor_id,'event_type',event_type,'from_state',from_state,'to_state',to_state) ORDER BY id) FROM public.calculator_review_events WHERE calculator_id='${id}' AND from_state='certified' AND to_state='published';`));assert.deepEqual(events,[{actor_id:owner.user.id,event_type:'lifecycle-transition',from_state:'certified',to_state:'published'}]);
 const manifest=await publicationManifest(db);assert.equal(manifest.length,210);const candidate=manifest.filter(row=>row.calculator_key==='synthetic-core');assert.deepEqual(candidate,[{calculator_key:'synthetic-core',slug:'synthetic-core',version:1}]);assert.deepEqual(manifest.filter(row=>row.calculator_key!=='synthetic-core'),before);assert.equal(await sentinels(),originalSentinels);
 const publishedRows=await rows();await deny(args,'stale-owner',owner.access_token);assert.equal(await rows(),publishedRows);assert.deepEqual(await publicationManifest(db),manifest);
 checks.push('Synthetic authenticated audited certified→published succeeds exactly once: owner actor/role and event, anonymous authoritative manifest210, all209 original tuples unchanged; reviewer/outsider/anon/stale/replay refuse, injected publication audit failure rolls back');
 return {kind:'SYNTHETIC_DISPOSABLE_PUBLICATION_ONLY',actor,events,originalPublished:209,manifestAfter:210,publicationCandidate:candidate[0],manifest};
}
