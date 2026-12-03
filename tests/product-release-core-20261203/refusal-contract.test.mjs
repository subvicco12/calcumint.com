// Offline contract checks only: no PostgreSQL/GoTrue acceptance claim.
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {safeDisposableError} from '../gotrue-services/fixture.mjs';
const source=readFileSync(new URL('./subset.postgres.mjs',import.meta.url),'utf8');
const expected=[...source.matchAll(/\{message:'(Disposable PostgreSQL (?:UNAPPLIED|EXACT_METADATA|DIVISION_BY_ZERO) SQLSTATE [0-9A-Z]{5})'\}/g)].map(x=>x[1]);
test('all six refusal sites require exact classification and SQLSTATE',()=>{assert.equal(expected.length,6);assert.deepEqual([...new Set(expected)].sort(),['Disposable PostgreSQL DIVISION_BY_ZERO SQLSTATE 22012','Disposable PostgreSQL EXACT_METADATA SQLSTATE P0001','Disposable PostgreSQL UNAPPLIED SQLSTATE P0001']);});
for(const message of new Set(expected))test(message,async()=>{
 const requirement={message};
 await assert.rejects(Promise.reject(Error(safeDisposableError(message))),requirement);
 for(const wrong of [message.replace(/SQLSTATE \w+$/,'SQLSTATE 42501'),'Disposable PostgreSQL QUERY_REFUSED SQLSTATE P0001',message+'\nprivate-detail']){
  await assert.rejects(assert.rejects(Promise.reject(Error(safeDisposableError(wrong))),requirement),assert.AssertionError);
 }
 await assert.rejects(assert.rejects(Promise.resolve('unexpected success'),requirement),assert.AssertionError);
});
