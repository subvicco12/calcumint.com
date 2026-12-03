// Representative changed-dispatcher check; reuses W1 vectors and existing browser runtime.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {build} from 'esbuild';
import {startBrowser} from '../next-runtime/cdp.mjs';
const require=createRequire(import.meta.url),root=process.cwd();
const cases=JSON.parse(await readFile(new URL('../public-calendar/cases.json',import.meta.url),'utf8')).filter(c=>['age-calculator','date-add-subtract-calculator','week-number-calculator'].includes(c.slug));
assert.equal(cases.length,3);
const app=await build({bundle:true,write:false,outfile:'/tmp/calendar-integration-app.js',platform:'browser',format:'iife',jsx:'automatic',define:{'process.env.NODE_ENV':'"production"','process.env':'{}'},alias:{'@':path.join(root,'src')},stdin:{resolveDir:root,sourcefile:'calendar-dispatcher-fixture.tsx',loader:'tsx',contents:`import {createRoot} from 'react-dom/client';import {CalculatorInteractive} from './src/components/calculator-interactive';createRoot(document.querySelector('main')!).render(<CalculatorInteractive slug={new URLSearchParams(location.search).get('slug')!}/>);`}});
const css=(await readFile('src/app/globals.css','utf8')).replace('@import "tailwindcss";','')+(app.outputFiles.find(f=>f.path.endsWith('.css'))?.text??'');
const server=createServer((req,res)=>{if(req.url==='/app.js'){res.setHeader('Content-Type','application/javascript');res.end(app.outputFiles.find(f=>f.path.endsWith('.js')).contents);}else if(req.url==='/app.css'){res.setHeader('Content-Type','text/css');res.end(css);}else{res.setHeader('Content-Type','text/html');res.end('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Calendar integration test</title><link rel="stylesheet" href="/app.css"><main class="container"></main><script src="/app.js"></script></html>');}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;const journeys=[];
try{
 browser=await startBrowser('http://127.0.0.1:'+server.address().port);await browser.send('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:true});
 const axe=await readFile(require.resolve('axe-core/axe.min.js'),'utf8');
 const enter=async values=>{for(const [key,value]of Object.entries(values))await browser.field('input[name="'+key+'"]',value);};
 const submit=async()=>{await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r'});await browser.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});};
 for(const row of cases){
  await browser.visit('/?slug='+row.slug);await browser.until('!!document.querySelector("form input")');await enter(row.input);await submit();await browser.until('!!document.querySelector("[role=status] strong")');const observed=await browser.js('document.querySelector("[role=status] strong").textContent');assert.equal(observed,row.result);
  await enter(row.invalid);assert.equal(await browser.js('!!document.querySelector("[role=status] strong")'),false);await submit();await browser.until('!!document.querySelector("[role=alert]")');await enter(row.input);await submit();await browser.until('!!document.querySelector("[role=status] strong")');assert.equal(await browser.js('document.querySelector("[role=status] strong").textContent'),row.result);assert.equal(await browser.js('document.documentElement.scrollWidth<=innerWidth'),true);
  await browser.js(axe);const violations=await browser.js('axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]}}).then(r=>r.violations.map(v=>v.id))');assert.deepEqual(violations,[]);journeys.push({slug:row.slug,width:360,input:row.input,expected:row.result,observed,staleCleared:true,invalidRefusalAndKeyboardRecovery:true,axeViolations:violations});
 }
 assert.deepEqual(browser.errors,[]);assert.deepEqual(browser.network.filter(r=>!r.allowed),[]);await writeFile(process.argv[2],JSON.stringify({scope:'Representative shared-dispatcher loopback checks; no production/account/publication assertion',journeys},null,2)+'\n');
}catch(error){await writeFile(process.argv[2]+'.failure.json',JSON.stringify({message:String(error).slice(0,1200),browserErrors:(browser?.errors??[]).slice(0,5),completed:journeys.length},null,2)+'\n');throw error;}
finally{await browser?.close();await new Promise(r=>server.close(r));}
