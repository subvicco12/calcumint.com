'use client';

import {useId,useRef,useState,type FormEvent} from 'react';
import {FinalResultPresentation} from '@/components/final-result-presentation';
import {cookingMeasurementConverter} from '@/calculators/conversion/catalog-batch-4';

const units={
 ml:'mL',l:'L',tsp_us:'U.S. tsp',tbsp_us:'U.S. tbsp',fl_oz_us:'U.S. fl oz',
 cup_us:'U.S. cup',pint_us:'U.S. pint',quart_us:'U.S. quart',gallon_us:'U.S. gallon',
} as const;
type Unit=keyof typeof units;
type Input={value:string;fromUnit:Unit;toUnit:Unit};
type Execute=(raw:Readonly<Record<string,string>>)=>{snapshot:{output:Readonly<Record<string,unknown>>}};
const scope='Approximate household conversion for U.S. liquid volumes and metric volumes. Ingredient weights, metric cups and imperial units are outside this scope.';

export function CookingMeasurementPublicCalculator({execute}:{execute:Execute}){
 const id=useId();
 const quantity=useRef<HTMLInputElement>(null);
 const [input,setInput]=useState<Input>({value:'1',fromUnit:'cup_us',toUnit:'ml'});
 const [result,setResult]=useState<number|null>(null);
 const [error,setError]=useState('');
 function update(changes:Partial<Input>){
  setInput(previous=>({...previous,...changes}));
  setResult(null);
  setError('');
 }
 function calculate(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  setError('');
  setResult(null);
  try{
   if(!input.value.trim())throw Error('Enter a quantity.');
   const value=execute(input).snapshot.output.result;
   if(typeof value!=='number'||!Number.isFinite(value))throw Error('The converted quantity is outside the supported range.');
   setResult(value);
  }catch(cause){
   setError(cause instanceof Error?cause.message:'Check the quantity and try again.');
   quantity.current?.focus();
  }
 }
 return <section aria-label="Cooking Measurement Converter" style={{minWidth:0,overflowWrap:'anywhere'}}>
  <p id={id+'-scope'}>{scope}</p>
  <form className="form-stack" aria-label="Cooking measurement inputs" aria-describedby={id+'-scope'} noValidate onSubmit={calculate}
   style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,12rem),1fr))',gap:'1rem'}}>
   <label>Quantity<input ref={quantity} name="value" type="text" inputMode="decimal" value={input.value}
    aria-invalid={!!error||undefined} aria-describedby={error?id+'-error':undefined}
    onChange={event=>update({value:event.target.value})}/></label>
   {(['fromUnit','toUnit'] as const).map(key=><label key={key}>{key==='fromUnit'?'From unit':'To unit'}
    <select name={key} value={input[key]} onChange={event=>update({[key]:event.target.value as Unit})}>
     {Object.entries(units).map(([code,label])=><option key={code} value={code}>{label}</option>)}
    </select>
   </label>)}
   <div style={{gridColumn:'1 / -1'}}><button className="button primary" type="submit">Calculate</button></div>
  </form>
  {error&&<p id={id+'-error'} role="alert">{error}</p>}
  {result!==null&&<FinalResultPresentation result={{
   primaryResult:{id:'result',label:'Converted volume',value:result,unit:units[input.toUnit]},
   methodology:cookingMeasurementConverter.formulas[0].description,
   sources:cookingMeasurementConverter.sources,
   warnings:['Displayed values may be rounded.'],
  }}/>}
 </section>;
}
