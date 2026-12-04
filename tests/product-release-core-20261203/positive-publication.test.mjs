// Assertion-harness fault tests ONLY; never PostgreSQL, GoTrue or hosted acceptance evidence.
import test from 'node:test';import assert from 'node:assert/strict';import{qualifyPositivePublication,readQualificationRpcResponse}from'./positive-publication.mjs';
const uid='00000000-0000-0000-0000-000000000001';
async function scenario(t,fault){
 let lifecycle='review',auditFailure=false,events=[];const original=Array.from({length:209},(_,i)=>({calculator_key:'live-sentinel-'+i,slug:'live-sentinel-'+i,version:1}));
 const manifest=()=>lifecycle==='published'?[...original,{calculator_key:'synthetic-core',slug:'synthetic-core',version:1}]:original;
 t.mock.method(globalThis,'fetch',async(url)=>({status:String(url).endsWith('calculator_source_evidence')?201:200,json:async()=>fault==='wrong-manifest'&&lifecycle==='published'?original:manifest()}));
 const db={url:'http://127.0.0.1:1',anonKey:'synthetic-anon',sql:async sql=>{
  if(sql.includes('SELECT json_build_object'))return JSON.stringify({user_id:uid,role:fault==='wrong-role'?'editor':'owner',active:true});
  if(sql.includes('SELECT lifecycle'))return lifecycle;
  if(sql.startsWith('CREATE FUNCTION')){auditFailure=true;return '';}
  if(sql.startsWith('DROP TRIGGER')){auditFailure=false;return '';}
  if(sql.includes('SELECT json_agg'))return JSON.stringify(events);
  throw Error('Unrecognized synthetic SQL');
 }};
 const rpc=async(name,args,token='synthetic-owner')=>{
  if(name==='record_calculator_qa_decision')return{status:200};
  if(token!=='synthetic-owner')return token==='synthetic-anon'?{status:401,body:{code:'42501'}}:{status:400,body:{code:'P0001',message:token==='synthetic-reviewer'?'Reviewer cannot publish calculators':'Platform admin required'}};
  if(args.p_expected_lifecycle!==lifecycle)return{status:fault==='stale-accepted'?200:400,body:{code:'P0001',message:'Calculator lifecycle changed concurrently or was not found'}};
  if(auditFailure){if(fault==='rollback-broken')lifecycle='published';return{status:400,body:{code:'P0001',message:'Synthetic publication audit failure'}};}
  lifecycle=args.p_target_lifecycle;if(lifecycle==='published')events=[{actor_id:fault==='wrong-actor'?'another-actor':uid,event_type:'lifecycle-transition',from_state:'certified',to_state:'published'}];return{status:200};
 };
 return qualifyPositivePublication(db,{owner:{user:{id:uid},access_token:'synthetic-owner'},reviewer:{access_token:'synthetic-reviewer'},outsider:{access_token:'synthetic-outsider'}},'synthetic-id',rpc,async()=>JSON.stringify({lifecycle,events}),async()=>'209 original tuples','209 original tuples',[]);
}
test('complete synthetic assertion trace accepts only coherent evidence (not runtime proof)',async t=>{const r=await scenario(t);assert.equal(r.manifestAfter,210);assert.equal(r.originalPublished,209);});
for(const fault of ['wrong-role','wrong-actor','wrong-manifest','rollback-broken','stale-accepted'])test('refuses incoherent evidence: '+fault,async t=>{await assert.rejects(scenario(t,fault));});

test('void RPC transport accepts204empty and retains JSON failures without swallowing malformed bodies',async()=>{assert.deepEqual(await readQualificationRpcResponse({status:204,text:async()=>''}),{status:204,body:null});assert.deepEqual(await readQualificationRpcResponse({status:400,text:async()=>'{"message":"synthetic refusal"}'}),{status:400,body:{message:'synthetic refusal'}});await assert.rejects(readQualificationRpcResponse({status:200,text:async()=>'invalid'}));});
