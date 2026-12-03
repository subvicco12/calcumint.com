"use client";
import {CohortLifetimeValuePublicForm,ReturnRateImpactPublicForm} from './private-model-workbench';
import {PunnettPublicTool} from './punnett-public-tool';
import {MeasuredBiologyTool} from './measured-biology-tool';
import {useState} from 'react';
import {unifiedPublicBindings} from '@/calculators/unified-public-bindings';
import {requiredCalculatorNumber} from '@/lib/registered-input-successor';
import {copyCalculationData} from '@/lib/calculation-snapshot';
import {PublicRaceTimeTool} from './public-race-time-tool';
import {CommercePublicCalculator} from './commerce-public-20261203/calculator';
import {CalculatorAccountActions} from './calculator-account-actions';
export function hasUnifiedPublicTool(slug:string){return unifiedPublicBindings.some(row=>row.slug===slug);}
export function UnifiedPublicTool({slug}:{slug:string}){
 const binding=unifiedPublicBindings.find(row=>row.slug===slug);
 const [captured,setCaptured]=useState<ReturnType<typeof copyCalculationData>|null>(null);
 if(!binding)return null;
 const capture=(input:Record<string,unknown>|null,output:Record<string,unknown>|null)=>setCaptured(input&&output?copyCalculationData(input,output):null);
 return <><div onChange={()=>setCaptured(null)}>{binding.masterId===204?<ReturnRateImpactPublicForm onSnapshot={capture}/>:binding.masterId===173?<CohortLifetimeValuePublicForm onSnapshot={capture}/>:binding.masterId===418?<PunnettPublicTool onSnapshot={capture}/>:([411,412,413,414,415,416,417,419,420].includes(binding.masterId))?<MeasuredBiologyTool catalogId={binding.masterId as 411|412|413|414|415|416|417|419|420} onSnapshot={capture}/>:binding.masterId===522?<PublicRaceTimeTool onSnapshot={capture}/>:<CommercePublicCalculator catalogId={binding.masterId as 181|201} parseDecimal={requiredCalculatorNumber} calculate={raw=>{
 setCaptured(null);const input=binding.definition.inputSchema.parse(raw) as Record<string,unknown>;
 const output=binding.definition.calculate(input,{}) as Record<string,unknown>;capture(input,output);return output;
 }}/>}</div><CalculatorAccountActions calculatorSlug={binding.slug} calculatorVersion={1} input={captured?.input??{}} output={captured?.output??null}/></>;
}
