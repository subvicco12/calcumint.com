/** Narrow current-resolution bridge to the existing exact-stage verifier; no authority issuer. */
import assert from 'node:assert/strict';
import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {immutableTreeQueryReader} from '../milestone100-20261114/source-immutable-queries.mjs';
import {verifyExactStage} from '../calculator-factory-source-20261112/exact-stage.mjs';
import {policy,capturePath,integrationPaths,preparationRef,reviewedCorrectionRef} from './policy.mjs';
const contexts=new WeakMap(),proved=new WeakSet(),split=b=>b.toString().split('\0').filter(Boolean);
const governanceViews=new Set(['tests/four-worker-integration-20261115/source-stage9.mjs','tests/parallel-source-20261110/core.mjs']);
function assertIntegration(context){
 const {actual,nativeHead}=context;
 assert.equal(actual.git(['rev-parse','--verify','HEAD^{commit}']).toString().trim(),nativeHead,'Native HEAD moved during Power431 proof');
 const header=actual.git(['cat-file','commit',nativeHead]).toString().split('\n\n')[0];
 assert.deepEqual(header.split('\n').filter(s=>s.startsWith('parent ')),['parent cfefc80b2376a63512fc08b7e8f222333c56e245'],'Power431 re-entry correction sole parent differs');
 const physical=actual.git(['cat-file','commit','cfefc80b2376a63512fc08b7e8f222333c56e245']).toString().split('\n\n')[0];
 assert.deepEqual(physical.split('\n').filter(s=>s.startsWith('parent ')),['parent '+reviewedCorrectionRef],'Power431 physical-order correction sole parent differs');
 const correction=actual.git(['cat-file','commit',reviewedCorrectionRef]).toString().split('\n\n')[0];
 assert.deepEqual(correction.split('\n').filter(s=>s.startsWith('parent ')),['parent '+preparationRef],'Power431 reviewed correction sole parent differs');
 const preparation=actual.git(['cat-file','commit',preparationRef]).toString().split('\n\n')[0];
 assert.deepEqual(preparation.split('\n').filter(s=>s.startsWith('parent ')),['parent '+policy.codeRef],'Power431 preparation sole parent differs');
 assert.deepEqual(split(actual.git(['diff','--name-only','-z',policy.codeRef,nativeHead])),integrationPaths,'Power431 integration scope differs');
 for(const path of integrationPaths){const target=resolve(actual.root,path),stat=lstatSync(target);assert(stat.isFile()&&!stat.isSymbolicLink(),'Regular integration source required');assert.equal(realpathSync(target),target,'Redirected integration source');assert(readFileSync(target).equals(actual.git(['show',nativeHead+':'+path])),'Committed integration bytes differ: '+path);}
 const bytes=actual.read(capturePath);assert.equal(createHash('sha256').update(bytes).digest('hex'),policy.captureSHA256,'Independent Power431 capture digest differs');
 const live=verifyExactStage({...actual,policy,captureBytes:bytes});
 assert.equal(actual.git(['rev-parse','--verify','HEAD^{commit}']).toString().trim(),nativeHead,'Native HEAD moved during Power431 final proof');
 return live;
}
export function assertPower431Stable(context){assert(proved.has(context),'Private Power431 capability required');return assertIntegration(context);}
export function power431Input(input){
 assert.deepEqual(Object.keys(input).sort(),['git','read','root'],'Exact Power431 inputs required');
 const retained=contexts.get(input.git);
 if(retained){assert.equal(input.read,retained.historicalInput.read,'Power431 historical reader differs');assert.equal(resolve(input.root),retained.actual.root,'Power431 historical root differs');assertPower431Stable(retained);return retained;}
 const actual=Object.freeze({...input,root:resolve(input.root)});
 assert.equal(actual.root,actual.git(['rev-parse','--show-toplevel']).toString().trim(),'Power431 actual root differs');
 const nativeHead=actual.git(['rev-parse','--verify','HEAD^{commit}']).toString().trim();
 const context={actual,nativeHead};const live=assertIntegration(context);
 // Project only independently approved two-path predecessor bytes and explicit V88 integration entry points.
 // Work must independently pin the complete integration delta before treating this bridge as governing authority.
 const read=path=>{
  const row=live.get(path);
  if(row){assert(row.predecessor,'Power431 predecessor bytes required');return actual.git(['cat-file','blob',row.predecessor.blob]);}
  if(governanceViews.has(path))return actual.git(['show',policy.predecessorRef+':'+path]);
  return actual.read(path);
 };
 const git=(args,options)=>{
  assertPower431Stable(context);
  if(JSON.stringify(args)===JSON.stringify(['status','--porcelain','--untracked-files=all','--','src']))return Buffer.alloc(0);
  return actual.git(args.map(a=>a==='HEAD'||/^HEAD[:^~]/.test(a)?policy.predecessorRef+a.slice(4):a),options);
 };
 for(const name of ['preloadCommits','preloadBlobs','preloadPaths'])if(typeof actual.git[name]==='function')git[name]=values=>actual.git[name](values);
 context.live=live;context.historicalInput=Object.freeze({read,git,root:actual.root});Object.freeze(context);proved.add(context);contexts.set(git,context);contexts.set(immutableTreeQueryReader(git),context);return context;
}

/** Refusal-only exact-byte precheck. It runs before any historical projection. */
export function assertPower431CurrentArgument(file,currentBytes,git){
 if(!policy.paths.includes(file))return;
 const bytes=readFileSync(new URL('../../'+capturePath,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),policy.captureSHA256,'Independent Power431 capture digest differs');
 const capture=JSON.parse(bytes);assert.equal(capture.codeRef,policy.codeRef);assert.equal(capture.predecessorRef,policy.predecessorRef);
 const rows=capture.rows.filter(row=>row.path===file);assert.equal(rows.length,1,'Exact Power431 argument scope required');const row=rows[0].current;
 assert.equal(row.path,file);assert.equal(row.ref,policy.codeRef);assert.match(row.blob,/^[a-f0-9]{40}$/);
 const approved=git(['cat-file','blob',row.blob]);assert(Buffer.isBuffer(approved),'Native Power431 blob bytes required');
 assert.equal(approved.length,row.bytes,'Native Power431 blob size differs');
 assert.equal(createHash('sha1').update(Buffer.from('blob '+approved.length+'\0')).update(approved).digest('hex'),row.blob,'Native Power431 blob content address differs');
 assert.equal(createHash('sha256').update(approved).digest('hex'),row.sha256,'Native Power431 blob digest differs');
 assert(Buffer.isBuffer(currentBytes)&&Buffer.prototype.equals.call(currentBytes,approved),'Current named application successor differs: '+file);
}
