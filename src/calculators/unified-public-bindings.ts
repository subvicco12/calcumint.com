import {referenceRatioPublicContracts} from '@/lib/reference-ratio-public-contracts';
import {retainedMathPublic} from '@/lib/retained-math-public';
import {energyPublicProfiles} from '@/lib/energy-public-profiles';
import {weightedGradeCalculator} from './travel/draft-master-517';
import {sleepDurationCalculator} from './travel/draft-master-518';
import {hardyWeinbergCalculator} from './biology/catalog-batch-2';
import {punnettSquareCalculator} from './biology/catalog-batch-3';
import {populationGrowthCalculator,doublingTimeCalculator} from './biology/catalog-batch-1';
import {fuelTripCostCalculator} from './travel/catalog-batch-2';
import {foodPublicBindings} from '@/lib/food-public-bindings';
import {clockPublicProfiles} from '@/lib/clock-public-profiles';
import {returnRateImpact} from './business/private-cohort-economics';
import {returnRateCaptureSchema,calculateReturnRateCapture} from '@/lib/return-rate-capture';
import {cohortLifetimeValue} from './business/private-cohort-economics';
import {dnaConcentrationCalculator,rnaConcentrationCalculator} from './biology/catalog-batch-8';
import {bacterialGrowthCalculator} from './biology/catalog-batch-7';
import {microbiologyDilutionCalculator} from './biology/catalog-batch-6';
import {cellDilutionCalculator} from './biology/catalog-batch-10';
import {cellConcentrationCalculator} from './biology/catalog-batch-9';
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
const measuredBiology=[{masterId:411,engine:populationGrowthCalculator},{masterId:412,engine:doublingTimeCalculator},{masterId:413,engine:cellDilutionCalculator},{masterId:414,engine:cellConcentrationCalculator},{masterId:415,engine:dnaConcentrationCalculator},{masterId:416,engine:rnaConcentrationCalculator},{masterId:417,engine:hardyWeinbergCalculator},{masterId:418,engine:punnettSquareCalculator},{masterId:419,engine:bacterialGrowthCalculator},{masterId:420,engine:microbiologyDilutionCalculator}].map(({masterId,engine})=>({masterId,slug:engine.slug,category:engine.category,historicalSlug:engine.slug,definition:engine as CalculatorDefinition<unknown,unknown>}));
const cohortDefinition:CalculatorDefinition<unknown,unknown>={id:cohortLifetimeValue.id,slug:'customer-lifetime-value-calculator',title:'Customer Lifetime Value Calculator',category:'finance-investment',version:1,riskClass:'financial',reviewStatus:'draft',inputSchema:cohortLifetimeValue.inputSchema,calculate:raw=>cohortLifetimeValue.calculate(raw),formulas:[{id:'supplied-cohort',expression:'−acquisition + Σ[pₜ(revenueₜ−costₜ)−unconditionalₜ]/(1+d)^t',description:cohortLifetimeValue.methodology}],sources:[{label:'Retained supplied-cohort model v1',note:'ba82e602 private-cohort-economics.ts; exact arithmetic, not a forecast or financial approval.'}],examples:[]};
const returnsDefinition:CalculatorDefinition<unknown,unknown>={id:returnRateImpact.id,slug:'return-rate-impact-calculator',title:'Return Rate Impact Calculator',category:'finance-investment',version:1,riskClass:'financial',reviewStatus:'draft',inputSchema:returnRateCaptureSchema,calculate:calculateReturnRateCapture,formulas:[{id:'supplied-return-comparison',expression:'contribution(q)=sales×(price−sale cost)−sales×q×(refund+incremental handling+incremental fee−recovered inventory); impact=after−before',description:returnRateImpact.methodology}],sources:[{label:'Retained before/after comparator v1',note:'Owner-approved product scope; original refund/recovery/fee UI boundaries retained. No accounting certification.'}],examples:[]};
const clockBindings=clockPublicProfiles.map(row=>({masterId:row.masterId,slug:row.definition.slug,category:row.definition.category,historicalSlug:row.definition.slug,definition:row.definition as CalculatorDefinition<unknown,unknown>}));
const fuelBinding={masterId:509,slug:fuelTripCostCalculator.slug,category:fuelTripCostCalculator.category,historicalSlug:fuelTripCostCalculator.slug,definition:fuelTripCostCalculator as CalculatorDefinition<unknown,unknown>};
const gradeSleepBindings=[{masterId:517,definition:weightedGradeCalculator},{masterId:518,definition:sleepDurationCalculator}].map(({masterId,definition})=>({masterId,slug:definition.slug,category:'everyday',historicalSlug:definition.slug,definition:{...definition,category:'everyday'} as CalculatorDefinition<unknown,unknown>}));
const energyBindings=energyPublicProfiles.map(({masterId,definition})=>({masterId,slug:definition.slug,category:definition.category,historicalSlug:definition.slug,definition:definition as CalculatorDefinition<unknown,unknown>}));
const retainedMathBindings=retainedMathPublic.map(({masterId,definition})=>({masterId,slug:definition.slug,category:definition.category,historicalSlug:definition.slug,definition:definition as CalculatorDefinition<unknown,unknown>}));
const referenceRatioBindings=referenceRatioPublicContracts.map(c=>({masterId:c.catalogId,slug:c.slug,category:c.engine.category,historicalSlug:c.slug,definition:c.engine as CalculatorDefinition<unknown,unknown>}));
export const unifiedPublicBindings=[...referenceRatioBindings,...retainedMathBindings,...energyBindings,...gradeSleepBindings,fuelBinding,...foodPublicBindings,...clockBindings,{masterId:204,slug:returnsDefinition.slug,category:returnsDefinition.category,historicalSlug:returnRateImpact.id,definition:returnsDefinition},{masterId:173,slug:cohortDefinition.slug,category:cohortDefinition.category,historicalSlug:cohortDefinition.id,definition:cohortDefinition},...commerce,...measuredBiology,{masterId:522,slug:raceDefinition.slug,category:'everyday',historicalSlug:race.id,definition:raceDefinition}];
export const unifiedPublicDefinitions=unifiedPublicBindings.filter(row=>![411,412,413,414,415,416,417,418,419,420,447,448,449,450,453,454,496,497,499,500,501,503,504,505,509].includes(row.masterId)).map(row=>row.definition);
