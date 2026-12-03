import {referenceRatioPublicContracts} from './reference-ratio-public-contracts';
import {businessMetricPublicContracts,executeBusinessMetric} from './business-metric-public-contracts';
import{deliveryContracts,deliveryWorkflows}from'./sole-verified-delivery-20261119/cohort';
import{earthContracts,earthWorkflows,earthResult}from'./sole-earth-astronomy-20261119/cohort';
import type{FactoryRaw,FactoryExecutionPacket}from'./calculator-factory/workflows';
import type{StructuredCalculationResult}from'@/calculators/final-framework/types';
import type{CalculatorDefinition}from'@/calculators/types';
type Profile={masterId:number;slug:string;title:string;definition:CalculatorDefinition<unknown,unknown>;fields:readonly{key:string;label:string;kind?:string;unit?:string;defaultValue?:unknown;options?:readonly string[]}[];scope:string;execute:(raw:FactoryRaw)=>FactoryExecutionPacket;result:(packet:FactoryExecutionPacket)=>StructuredCalculationResult};
/** Exact retained scalar/astronomy contracts only; weather identity overlaps remain separate. */
export const catalogFamilyPublicProfiles:readonly Profile[]=[
 ...referenceRatioPublicContracts.map(c=>({masterId:c.catalogId,slug:c.slug,title:c.title,definition:c.engine as unknown as CalculatorDefinition<unknown,unknown>,fields:c.fields,scope:c.limitations,execute:c.workflows.execute,result:c.result})),
 ...businessMetricPublicContracts.map(c=>({masterId:c.catalogId,slug:c.slug,title:c.title,definition:c.engine as unknown as CalculatorDefinition<unknown,unknown>,fields:c.fields,scope:c.limitations,execute:(raw:FactoryRaw)=>executeBusinessMetric(c.catalogId,raw),result:c.result})),
 ...deliveryContracts.filter(c=>[162,163,179,493].includes(c.catalogId)).map(c=>({masterId:c.catalogId,slug:c.slug,title:c.title,definition:c.engine as unknown as CalculatorDefinition<unknown,unknown>,fields:c.fields,scope:c.limitations,execute:deliveryWorkflows(c.catalogId).execute,result:c.result})),
 ...earthContracts.filter(c=>[532,533,534].includes(c.catalogId)).map(c=>({masterId:c.catalogId,slug:c.slug,title:c.title,definition:c.engine as unknown as CalculatorDefinition<unknown,unknown>,fields:c.fields,scope:c.limitations+' Mathematical model only; no flight, navigation or system-design suitability is established.',execute:earthWorkflows(c.catalogId).execute,result:earthResult})),
];
