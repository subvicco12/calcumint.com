/** Draft public identities for retained engines; no certification or publication authority. */
import type {CalculatorDefinition} from './types';
import {privateOwnerDefinitions} from './private-owner-definitions';
import {suppliedExponentRaceTime as race} from './private-supplied-forecast-models';
const commerce=[
 {masterId:181,slug:'subscription-pricing-calculator',category:'finance-investment'},
 {masterId:201,slug:'promotion-profitability-calculator',category:'finance-investment'},
].map(binding=>{
 const engine=privateOwnerDefinitions.find(row=>row.masterId===binding.masterId)!.definition;
 if(engine.id!==`private.owner.${binding.masterId}`||engine.version!==1)throw Error('Retained commerce binding differs');
 return {...binding,historicalSlug:engine.slug,definition:{...engine,slug:binding.slug,category:binding.category,reviewStatus:'draft' as const}};
});
const raceDefinition:CalculatorDefinition<unknown,unknown>={
 id:race.id,slug:'race-time-predictor',title:'Race Time Predictor',category:'everyday',version:1,riskClass:'standard',reviewStatus:'draft',
 inputSchema:race.inputSchema,calculate:raw=>race.calculate(raw),
 formulas:[{id:'supplied-exponent',expression:'T₂ = T₁ × (D₂ / D₁)^b',description:race.methodology}],
 sources:[{label:'Retained owner-adopted supplied-exponent scenario',note:'private-supplied-forecast-models v1; supplied reference is not independent calibration or accuracy approval.'}],
 examples:[{label:'Supplied exponent scenario',input:{referenceDistanceMetres:5000,targetDistanceMetres:10000,referenceTimeSeconds:1500,exponent:2,calibrationReference:'User-supplied scenario'},expected:{targetTimeSeconds:6000,exponent:2,calibrationReference:'User-supplied scenario'}}],
};
export const unifiedPublicBindings=[...commerce,{masterId:522,slug:raceDefinition.slug,category:'everyday',historicalSlug:race.id,definition:raceDefinition}];
export const unifiedPublicDefinitions=unifiedPublicBindings.map(row=>row.definition);
