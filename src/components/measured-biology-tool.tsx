"use client";
import{useId,useState,type FormEvent}from'react';
import{unifiedPublicBindings}from'@/calculators/unified-public-bindings';
import{requiredCalculatorNumber}from'@/lib/registered-input-successor';
import{FinalCalculatorRenderer}from'./final-calculator-renderer';
const profiles={
 413:{fields:[['stockCellsPerMl','Stock concentration (cells/mL)','1000000'],['desiredCells','Desired cells','500000'],['finalVolumeMl','Final volume (mL)','2']],metrics:[['stockVolumeMl','Stock suspension volume','mL'],['mediumVolumeMl','Medium volume','mL'],['resultingCellsPerMl','Resulting concentration','cells/mL']],scope:'Measured suspension arithmetic only. This does not establish viability, culture conditions or a laboratory protocol.'},
 414:{fields:[['totalCellsCounted','Total cells counted','200'],['squaresCounted','Large squares counted','4'],['dilutionFactor','Dilution factor','2']],metrics:[['cellsPerMl','Cell concentration','cells/mL'],['averageCellsPerSquare','Average cells per large square','cells']],scope:'Large hemocytometer squares of 10⁻⁴ mL each only. Supplied counts and dilution factor; no viability, diagnostic or clinical determination.'},
}as const;
export function MeasuredBiologyTool({catalogId,onSnapshot}:{catalogId:413|414;onSnapshot:(input:Record<string,unknown>|null,output:Record<string,unknown>|null)=>void}){
 const id=useId(),profile=profiles[catalogId],definition=unifiedPublicBindings.find(row=>row.masterId===catalogId)!.definition;
 const[result,setResult]=useState<Record<string,unknown>|null>(null),[error,setError]=useState('');
 const clear=()=>{setResult(null);setError('');onSnapshot(null,null);};
 const submit=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();clear();const form=event.currentTarget,data=new FormData(form);let field='';try{
 const raw=Object.fromEntries(profile.fields.map(([key,label])=>{field=key;const value=String(data.get(key)??'');if(!value.trim())throw Error('Enter '+label);return[key,requiredCalculatorNumber(value)];}));
 const input=definition.inputSchema.parse(raw)as Record<string,unknown>,output=definition.calculate(input,{})as Record<string,unknown>;
 setResult(output);onSnapshot(input,output);
 }catch{setError('Enter complete values within the stated measurement model; dilution cannot require more stock than final volume.');const input=form.elements.namedItem(field);if(input instanceof HTMLElement)input.focus();}};
 const metric=([key,label,unit]:readonly string[])=>({id:key,label,value:String(result?.[key]),unit});
 return <section className="calculator-ui" aria-label={definition.title} style={{minWidth:0,overflowWrap:'anywhere'}}><p id={id+'-scope'}>{profile.scope} Example inputs are prefilled; replace them with your measurements.</p><form aria-label={definition.title} aria-describedby={id+'-scope'} onSubmit={submit} onChange={clear} noValidate><div className="field-grid">{profile.fields.map(([key,label,example])=><label className="field" key={key}>{label}<input name={key} type="text" inputMode="decimal" required maxLength={128} defaultValue={example} style={{minWidth:0,maxWidth:'100%',minHeight:44}}/></label>)}</div><button type="submit" style={{minHeight:44}}>Calculate</button></form>{error&&<p role="alert">{error}</p>}{result&&<FinalCalculatorRenderer result={{primaryResult:metric(profile.metrics[0]),metrics:profile.metrics.slice(1).map(metric),methodology:definition.formulas.map(row=>row.description).join(' ')}}/>}</section>;
}
