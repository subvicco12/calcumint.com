import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {power431Input} from './current-resolution.mjs';
import {immutableTreeQueryReader} from '../milestone100-20261114/source-immutable-queries.mjs';
import {sourceGit} from '../parallel-source-20261110/baseline-runtime.mjs';
const root=fileURLToPath(new URL('../../',import.meta.url)).replace(/\/$/,'');
test('immutable re-entry is bound to the same fresh native context, reader and root',()=>{
 let mode='live';
 const native=(args,options)=>{
  if(mode==='head'&&JSON.stringify(args)===JSON.stringify(['rev-parse','--verify','HEAD^{commit}']))return Buffer.from('849d5f8dbcd2b658f701f04c034d6eba2ae05aeb\n');
  if(mode==='parent'&&args[0]==='cat-file'&&args[1]==='commit')return Buffer.from(sourceGit(args,options).toString().replace(/^parent [a-f0-9]{40}$/m,'parent '+'0'.repeat(40)));
  return sourceGit(args,options);
 };
 let forged=false;
 const read=p=>forged&&p==='src/components/publication20-tool.tsx'?Buffer.from('substituted'):readFileSync(p);
 const live=power431Input({read,git:native,root});
 const input={...live.historicalInput,git:immutableTreeQueryReader(live.historicalInput.git)};
 assert.equal(power431Input(input),live);
 assert.equal(power431Input({...input,git:immutableTreeQueryReader(input.git)}),live);
 assert.throws(()=>power431Input({...input,read:p=>input.read(p)}),/historical reader differs/);
 assert.throws(()=>power431Input({...input,root:root+'/wrong'}),/historical root differs/);
 assert.throws(()=>power431Input({...input,git:(...args)=>input.git(...args)}),/re-entry correction sole parent differs/);
 forged=true;assert.throws(()=>power431Input(input),/Current|current|bytes|source/i);forged=false;
 mode='head';assert.throws(()=>power431Input(input),/Native HEAD moved/);
 mode='parent';assert.throws(()=>power431Input(input),/sole parent differs/);
 mode='live';assert.equal(power431Input(input),live);
});
