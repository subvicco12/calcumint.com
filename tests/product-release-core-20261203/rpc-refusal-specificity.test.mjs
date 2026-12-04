// Offline assertion regressions only; no PostgREST/RLS acceptance claim.
import test from 'node:test';import assert from 'node:assert/strict';import {checkDeniedCreation}from'./rpc-access-contract.mjs';
const same=async()=>'[[],[],[]]';
for(const [callerClass,response]of [
 ['outsider',{status:401,body:{code:'PGRST301',message:'Invalid JWT'}}],
 ['expired',{status:400,body:{code:'P0001',message:'Platform admin permission required'}}],
 ['anonymous',{status:401,body:{code:'PGRST301',message:'Invalid JWT'}}],
 ['missing',{status:401,body:{code:'PGRST302',message:'Anonymous role unavailable'}}],
 ['outsider',{status:403,body:{code:'42501'}}],
 ['expired',{status:401,body:{code:'PGRST301',message:'Invalid signature'}}],
 ['malformed',{status:401,body:{code:'PGRST301',message:'JWT expired'}}],
 ['role-mismatched',{status:401,body:{code:'PGRST301',message:'Invalid JWT'}}],
])test(callerClass+' cannot pass using another caller refusal category',async()=>{await assert.rejects(checkDeniedCreation(async()=>response,same,{}, {callerClass,token:'synthetic-only'},[]));});

const {checkDeniedOperation}=await import('./rpc-access-contract.mjs');
const operations={assign_calculator_reviewer:'Admin permission required',record_calculator_qa_decision:'Reviewer permission required',transition_calculator_with_audit:'Platform admin required'};
for(const[operation,message]of Object.entries(operations)){
 test(operation+' verifies this operation refusal and per-request invariance',async()=>{
  const receipts=[];await checkDeniedOperation(async()=>({status:400,body:{code:'P0001',message}}),same,operation,{}, {callerClass:'outsider',token:'synthetic-only'},receipts);assert.equal(receipts[0].unchanged,true);
  await assert.rejects(checkDeniedOperation(async()=>({status:400,body:{code:'P0001',message:'Platform admin permission required'}}),same,operation,{}, {callerClass:'outsider',token:'synthetic-only'},[]));
 });
 test(operation+' mutation cannot be concealed by a later compensating request',async()=>{
  let n=0,calls=0;const receipts=[];await assert.rejects(checkDeniedOperation(async()=>{calls++;return{status:400,body:{code:'P0001',message}}},async()=>n++?'changed':'initial',operation,{}, {callerClass:'outsider',token:'synthetic-only'},receipts));assert.equal(calls,1);assert.equal(n,2);assert.equal(receipts[0].unchanged,false);
 });
}
test('transport uncertainty still observes state and cannot become refusal evidence',async()=>{let n=0;const receipts=[];await assert.rejects(checkDeniedOperation(async()=>{throw Error('private-secret')},async()=>{n++;return'same'},'assign_calculator_reviewer',{}, {callerClass:'outsider',token:'private-token'},receipts),e=>!String(e).includes('private'));assert.equal(n,2);assert.equal(receipts[0].transportFailed,true);assert(!JSON.stringify(receipts).includes('private'));});
test('reviewer publication requires its own policy refusal, not outsider refusal',async()=>{await checkDeniedOperation(async()=>({status:400,body:{code:'P0001',message:'Reviewer cannot publish calculators'}}),same,'transition_calculator_with_audit',{}, {callerClass:'reviewer',token:'synthetic-only'},[]);await assert.rejects(checkDeniedOperation(async()=>({status:400,body:{code:'P0001',message:'Platform admin required'}}),same,'transition_calculator_with_audit',{}, {callerClass:'reviewer',token:'synthetic-only'},[]));});

test('unknown caller cannot send a request',async()=>{let calls=0;await assert.rejects(checkDeniedCreation(async()=>{calls++},same,{}, {callerClass:'unknown',token:'synthetic-only'},[]));assert.equal(calls,0);});
