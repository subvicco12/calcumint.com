import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {assertPower431CurrentArgument} from './current-resolution.mjs';
import {policy} from './policy.mjs';
import {rejectChangedSourceArgument} from '../construction-ci-recovery-20261116/negative-source-arguments.mjs';
const root=new URL('../../',import.meta.url),source=readFileSync(new URL('../parallel-source-20261110/core.mjs',import.meta.url),'utf8');
const namedBody=/export function assertNamedApplicationSuccessor\(file,recordedSHA256,currentBytes,read=readFileSync,git=sourceGit\)\{([^\n]+)\}/.exec(source)?.[1];assert(namedBody,'Original extraction-compatible named body required');
const stageBody=/function currentStage8Input\(read,git,namedArgument\)\{([\s\S]*?)\n\}/.exec(source)?.[1];assert(stageBody);
const nativeGit=args=>execFileSync('git',args,{cwd:root,stdio:['ignore','pipe','pipe']}),capture=JSON.parse(readFileSync(new URL('../../docs/power431-v88-20261206/source-capture.json',import.meta.url))),file='src/components/publication20-tool.tsx',row=capture.rows.find(r=>r.path===file),approved=nativeGit(['cat-file','blob',row.current.blob]),predecessor=nativeGit(['cat-file','blob',row.predecessor.blob]);
function fixture(mode='read',transport=nativeGit){
 const events=[],defaultRead=path=>readFileSync(new URL('../../'+path,import.meta.url)),defaultGit=args=>transport(args),customRead=path=>defaultRead(path),customGit=args=>transport(args);
 const fullProof=new Function('assertPower431CurrentArgument','provePinnedSourceStage8','root','readFileSync','primeRetainedImmutableAvailability','return function(read,git,namedArgument){'+stageBody+'\n}')(assertPower431CurrentArgument,()=>{events.push('full proof');throw Error('Original complete proof reached');},String(root),defaultRead,()=>{throw Error('Unreachable availability');});
 const run=new Function('rejectChangedSourceArgument','rejectWrongWorkflowClaim','currentStage8Input','completeStage8','readFileSync','sourceGit','return function(file,recordedSHA256,currentBytes,read=readFileSync,git=sourceGit){'+namedBody+'}')(rejectChangedSourceArgument,()=>events.push('native claim'),fullProof,()=>{events.push('projection');throw Error('Unreachable projection');},defaultRead,defaultGit);
 return {run,events,read:mode==='read'?customRead:defaultRead,git:mode==='git'?customGit:defaultGit};
}
for(const mode of ['read','git']){
 test('exact authorized bytes on custom '+mode+' reach original proof without projecting',()=>{const f=fixture(mode);assert.throws(()=>f.run(file,'retained-claim',approved,f.read,f.git),/Original complete proof reached/);assert.deepEqual(f.events,['full proof']);});
 test('wrong supplied bytes on custom '+mode+' refuse before proof/projection',()=>{const f=fixture(mode);assert.throws(()=>f.run(file,'retained-claim',Buffer.from('incorrect caller bytes'),f.read,f.git),/Current named application successor differs/);assert.deepEqual(f.events,[]);});
 test('valid V88 predecessor is refused as current argument on custom '+mode,()=>{const f=fixture(mode);assert.throws(()=>f.run(file,'retained-claim',predecessor,f.read,f.git),/Current named application successor differs/);assert.deepEqual(f.events,[]);});
}
test('non-Buffer argument cannot spoof equality',()=>{const f=fixture('git');assert.throws(()=>f.run(file,'claim',{equals:()=>true},f.read,f.git),/Current named application successor differs/);assert.deepEqual(f.events,[]);});
test('substituted native Git blob fails content address before projection',()=>{const f=fixture('git',args=>JSON.stringify(args)===JSON.stringify(['cat-file','blob',row.current.blob])?predecessor:nativeGit(args));assert.throws(()=>f.run(file,'claim',approved,f.read,f.git),/Native Power431 blob (size|content address|digest) differs/);assert.deepEqual(f.events,[]);});
test('both authorized paths check exact bytes while unrelated paths gain no admission',()=>{for(const r of capture.rows){const bytes=nativeGit(['cat-file','blob',r.current.blob]);assert.equal(assertPower431CurrentArgument(r.path,bytes,nativeGit),undefined);assert.throws(()=>assertPower431CurrentArgument(r.path,Buffer.from('wrong'),nativeGit),/Current named application successor differs/);}const f=fixture('git');assert.throws(()=>f.run('src/unrelated.ts','claim',Buffer.from('unapproved'),f.read,f.git),/Original complete proof reached/);assert.deepEqual(f.events,['full proof']);});
test('native byte check retains the existing claim-before-proof ordering',()=>{const f=fixture('default');assert.throws(()=>f.run(file,'claim',approved,f.read,f.git),/Original complete proof reached/);assert.deepEqual(f.events,['native claim','full proof']);});
test('frozen332 reproduces custom-reader projection of unvalidated supplied bytes',()=>{
 const old=nativeGit(['show','3326468ee7dea41744434b70faac23f2b60cfe74:tests/parallel-source-20261110/core.mjs']).toString();const body=/export function assertNamedApplicationSuccessor\(file,claim,currentBytes,read=readFileSync,git=sourceGit\)\{([\s\S]*?)\n\}\nexport function assertSevenTestSuccessor/.exec(old)?.[1];assert(body);
 let projected=false;const historical={read:()=>{projected=true;return predecessor;},git:nativeGit};const run=new Function('readFileSync','sourceGit','rejectWrongWorkflowClaim','rejectChangedSourceArgument','power431Scope','runPower431','powerV88_assertNamedApplicationSuccessor','return function(file,claim,currentBytes,read,git){'+body+'\n}')(readFileSync,nativeGit,()=>{},()=>{},()=>({historicalInput:historical,live:new Map([[file,row]])}),(_s,fn)=>fn(),(_file,_claim,bytes)=>{assert(bytes.equals(predecessor));return{historicalFixtureOnly:true};});
 const result=run(file,'claim',Buffer.from('wrong supplied bytes'),()=>approved,args=>nativeGit(args));assert.equal(result.historicalFixtureOnly,true);assert.equal(projected,true);
});

test('matching forged custom-reader bytes cannot nominate the current argument',()=>{const f=fixture('read'),wrong=Buffer.from('forged current source');assert.throws(()=>f.run(file,'claim',wrong,()=>wrong,f.git),/Current named application successor differs/);assert.deepEqual(f.events,[]);});
test('Buffer equality override cannot conceal substituted bytes',()=>{const f=fixture('git'),wrong=Buffer.from('wrong bytes');wrong.equals=()=>true;assert.throws(()=>f.run(file,'claim',wrong,f.read,f.git),/Current named application successor differs/);assert.deepEqual(f.events,[]);});
