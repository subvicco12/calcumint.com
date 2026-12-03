/** Exact retained-engine agreement only; never replace a stored result or adopt QA. */
import{z}from'zod';
import{derivativeCalculator,integralCalculator,limitCalculator}from'@/calculators/advanced-math/catalog-batch-9';
import{speedCalculator,velocityCalculator,accelerationCalculator,distanceTimeCalculator,forceCalculator,powerCalculator,potentialEnergyCalculator}from'@/calculators/physics/catalog-batch-1';
import type{CalculatorDefinition}from'@/calculators/types';
import{runCalculator}from'@/calculators/engine';
import{copyCalculationData,createCalculationSnapshot}from'./calculation-snapshot';
import{sameRecordedJson}from'./recorded-json-equality';
export const calculusPhysicsReplayBindings=[
 [246,derivativeCalculator],[247,integralCalculator],[248,limitCalculator],
 [302,speedCalculator],[303,velocityCalculator],[304,accelerationCalculator],[305,distanceTimeCalculator],[306,forceCalculator],[308,powerCalculator],[310,potentialEnergyCalculator],
]as const;
const definitions=calculusPhysicsReplayBindings.map(([masterId,definition])=>({masterId,definition:definition as unknown as CalculatorDefinition<Record<string,unknown>,Record<string,unknown>>}));
const shape=z.object({calculatorSlug:z.string().min(1).max(200),calculatorVersion:z.number().int().positive(),input:z.record(z.string(),z.unknown()),output:z.record(z.string(),z.unknown())}).strict();
export function verifyCalculusPhysicsSnapshot(raw:unknown){
 const clean=copyCalculationData({value:raw},{}).input.value,snapshot=createCalculationSnapshot(shape.parse(clean));
 const binding=definitions.find(c=>c.definition.slug===snapshot.calculatorSlug&&c.definition.version===snapshot.calculatorVersion);
 if(!binding)throw Error('Exact immutable calculus/physics version unavailable; no upgrade applied');
 const input=binding.definition.inputSchema.parse(snapshot.input);
 if(Object.keys(snapshot.input).some(key=>!Object.hasOwn(input,key)))throw Error('Unsupported recorded input fields');
 const expected=runCalculator(binding.definition,input).output;
 if(!sameRecordedJson(expected,snapshot.output))throw Error('Recorded output differs from the exact retained engine');
 return Object.freeze({snapshot,engineId:binding.definition.id,engineVersion:binding.definition.version,scope:'Exact forward-engine agreement including original schema normalization; no independent acceptance, safety suitability, certification or publication.'});
}
