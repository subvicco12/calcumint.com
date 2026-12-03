'use client';

import {useId,useState,type FormEvent} from 'react';
import {FinalResultPresentation} from '@/components/final-result-presentation';

type CatalogId=181|201;
type Calculate=(input:Record<string,unknown>)=>unknown;
const labels={
 currency:'Currency',period:'Billing or comparison period',cost:'Cost per subscription',rate:'Percentage',
 unit:'Unit label',beforeRevenue:'Baseline revenue',beforeUnits:'Baseline units',beforeCost:'Baseline total costs',
 promoRevenue:'Promotion revenue',promoUnits:'Promotion units',promoCost:'Promotion total costs',
} as const;
type Field=keyof typeof labels;
const scenarioFields=['unit','beforeRevenue','beforeUnits','beforeCost','promoRevenue','promoUnits','promoCost'] as const;
const scopes={
 181:'Use your supplied unit cost for one billing period and choose markup or target margin. Include the costs you intend the price to cover. The result is a calculated price, without demand forecasts, automatic fees or taxes.',
 201:'Enter actual or supplied scenario totals for the same currency and period. For contribution, include variable costs and any promotion costs. For profit, include all attributable costs and promotion costs. Count each cost once. Units are supplied separately. Results compare the entered scenarios without estimating causal uplift.',
};
const examples={
 181:{currency:'USD',period:'month',cost:'80',rate:'25'},
 201:{currency:'USD',period:'month',unit:'item',beforeRevenue:'100',beforeUnits:'10',beforeCost:'60',promoRevenue:'150',promoUnits:'20',promoCost:'90'},
};

export function CommercePublicCalculator({catalogId,calculate,parseDecimal}:{catalogId:CatalogId;calculate:Calculate;parseDecimal:(raw:string)=>number}){
 return <CommerceForm key={catalogId} catalogId={catalogId} calculate={calculate} parseDecimal={parseDecimal}/>;
}

function CommerceForm({catalogId,calculate,parseDecimal}:{catalogId:CatalogId;calculate:Calculate;parseDecimal:(raw:string)=>number}){
 const id=useId();
 const pricing=catalogId===181;
 const [mode,setMode]=useState(pricing?'markup':'contribution');
 const [result,setResult]=useState<{primary:number;before?:number;promotion?:number;unit:string}|null>(null);
 const [error,setError]=useState('');
 const fields:readonly Field[]=pricing?['currency','period','cost','rate']:['currency','period',...scenarioFields];
 const clear=()=>{setResult(null);setError('');};
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  clear();
  const form=event.currentTarget;
  const data=new FormData(form);
  let invalidField:Field|undefined;
  function read(field:Field,numeric:false):string;
  function read(field:Field,numeric:true):number;
  function read(field:Field,numeric:boolean){
   const raw=String(data.get(field)??'').trim();
   invalidField=field;
   if(!raw)throw Error('Enter '+labels[field]+'.');
   const value=numeric?parseDecimal(raw):raw;
   if(typeof value==='number'&&!Number.isFinite(value))throw Error('Enter a complete supported decimal for '+labels[field]+'.');
   invalidField=undefined;
   return value;
  }
  try{
   const currency=read('currency',false),period=read('period',false);
   const input=pricing?{currency,period,mode,cost:read('cost',true),
    ...(mode==='markup'?{markupPercent:read('rate',true)}:{targetMarginPercent:read('rate',true)}),
   }:{currency,period,mode,unit:read('unit',false),
    before:{revenue:read('beforeRevenue',true),units:read('beforeUnits',true),costs:[{name:'Supplied baseline costs',amount:read('beforeCost',true)}]},
    promotion:{revenue:read('promoRevenue',true),units:read('promoUnits',true),costs:[{name:'Supplied promotion costs',amount:read('promoCost',true)}]},
   };
   const output=calculate(input) as Record<string,unknown>;
   const primary=output[pricing?'price':'incremental'];
   if(typeof primary!=='number'||!Number.isFinite(primary))throw Error('A finite result is unavailable.');
   if(pricing)setResult({primary,unit:currency+' per '+period});
   else {
    const {before,promotion}=output;
    if(typeof before!=='number'||typeof promotion!=='number'||!Number.isFinite(before)||!Number.isFinite(promotion))throw Error('A finite comparison is unavailable.');
    setResult({primary,before,promotion,unit:currency});
   }
  }catch(cause){
   setError(cause instanceof Error?cause.message:'Check the supplied inputs.');
   if(invalidField){const input=form.elements.namedItem(invalidField);if(input instanceof HTMLInputElement)input.focus();}
  }
 }
 const defaults:Partial<Record<Field,string>>=examples[catalogId];
 return <section aria-label={pricing?'Subscription Pricing Calculator':'Promotion Profitability Calculator'} style={{minWidth:0,overflowWrap:'anywhere'}}>
  <p id={id+'-scope'}>{scopes[catalogId]}</p>
  <p>Example inputs are prefilled. Replace them with your own values.</p>
  <form className="form-stack" aria-label="Calculator inputs" aria-describedby={id+'-scope'} noValidate onSubmit={submit} onChange={clear}
   style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,12rem),1fr))',gap:'1rem'}}>
   <label>{pricing?'Pricing method':'Comparison measure'}
    <select value={mode} onChange={event=>setMode(event.target.value)}>
     {pricing?<><option value="markup">Markup</option><option value="target-margin">Target margin</option></>:<><option value="contribution">Contribution</option><option value="profit">Profit</option></>}
    </select>
   </label>
   {fields.map(field=><label key={field}>{field==='rate'?(mode==='markup'?'Markup (%)':'Target margin (%)'):labels[field]}
    <input key={field==='rate'?mode:field} name={field} type="text" maxLength={128}
     defaultValue={field==='rate'&&mode==='target-margin'?'20':defaults[field]}
     inputMode={['currency','period','unit'].includes(field)?undefined:'decimal'}/>
   </label>)}
   <div style={{gridColumn:'1 / -1'}}><button type="submit" className="button primary">Calculate</button></div>
  </form>
  {error&&<p role="alert">{error}</p>}
  {result&&<FinalResultPresentation result={{
   primaryResult:{id:'value',label:pricing?'Calculated subscription price':mode==='profit'?'Incremental profit':'Incremental contribution',value:result.primary,unit:result.unit},
   metrics:result.before===undefined||result.promotion===undefined?undefined:[
    {id:'before',label:'Baseline',value:result.before,unit:result.unit},
    {id:'promotion',label:'Promotion',value:result.promotion,unit:result.unit},
   ],
   methodology:scopes[catalogId],
  }}/>}
 </section>;
}
