"use client";
import{useId,useState,type FormEvent}from'react';
import{energyPublicProfiles}from'@/lib/energy-public-profiles';
import{requiredCalculatorNumber}from'@/lib/registered-input-successor';
import{copyCalculationData}from'@/lib/calculation-snapshot';
import{FinalCalculatorRenderer}from'./final-calculator-renderer';
import{CalculatorAccountActions}from'./calculator-account-actions';
export function hasEnergyPublicTool(slug:string){return energyPublicProfiles.some(row=>row.definition.slug===slug);}
export function EnergyPublicTool({slug}:{slug:string}){
 const id=useId(),profile=energyPublicProfiles.find(row=>row.definition.slug===slug)!,engine=profile.definition;
 const[captured,setCaptured]=useState<ReturnType<typeof copyCalculationData>|null>(null),[error,setError]=useState('');const clear=()=>{setCaptured(null);setError('');};
 const submit=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();clear();try{const data=new FormData(event.currentTarget),raw=Object.fromEntries(profile.fields.map(([key])=>{const text=String(data.get(key)??'');if(!text.trim())throw Error('Missing input');return[key,requiredCalculatorNumber(text)];})),input=engine.inputSchema.parse(raw),output=engine.calculate(input,{});if([...Object.values(input),...Object.values(output)].some(v=>v!==0&&Math.abs(v)<2.2250738585072014e-308))throw Error('Subnormal values are outside new capture bounds');setCaptured(copyCalculationData(input,output));}catch{setError('Enter complete finite values within this model’s supported input and result bounds.');}};
 const metric=([key,label,unit]:readonly string[])=>({id:key,label,value:String(captured?.output[key]),unit});
 return <section className="calculator-ui" aria-label={engine.title} style={{minWidth:0,overflowWrap:'anywhere'}}><p id={id}>{profile.scope} New capture accepts finite normal numbers and genuine zero only. Example inputs are prefilled; replace them with your supplied values.</p><form aria-label={engine.title} aria-describedby={id} onSubmit={submit} onChange={clear} noValidate>{profile.fields.map(([key,label])=><label className="field" key={key}>{label}<input name={key} type="text" inputMode="decimal" required maxLength={128} defaultValue={String(engine.examples[0].input[key])} style={{minWidth:0,maxWidth:'100%',minHeight:44}}/></label>)}<button type="submit" style={{minHeight:44}}>Calculate</button></form>{error&&<p role="alert">{error}</p>}{captured&&<FinalCalculatorRenderer result={{primaryResult:metric(profile.metrics[0]),metrics:profile.metrics.slice(1).map(metric),methodology:engine.formulas.map(f=>f.description+' '+f.expression).join(' '),sources:engine.sources,warnings:['Draft supplied-input arithmetic; independent source applicability, precision and applicable specialist review remain pending.']}}/>}<CalculatorAccountActions calculatorSlug={slug} calculatorVersion={1} input={captured?.input??{}} output={captured?.output??null}/></section>;
}
