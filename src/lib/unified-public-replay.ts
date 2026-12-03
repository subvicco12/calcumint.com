import {returnRateImpact} from '@/calculators/business/private-cohort-economics';
import {unifiedPublicBindings} from '@/calculators/unified-public-bindings';
import {createCalculationSnapshot,copyCalculationData} from './calculation-snapshot';
import {sameRecordedJson} from './recorded-json-equality';
import {z} from 'zod';
const shape=z.object({calculatorSlug:z.string(),calculatorVersion:z.literal(1),input:z.record(z.string(),z.unknown()),output:z.record(z.string(),z.unknown())}).strict();
export function verifyUnifiedPublicSnapshot(raw:unknown){
 const clean=copyCalculationData({value:raw},{}).input.value;
 const snapshot=createCalculationSnapshot(shape.parse(clean));
 const binding=unifiedPublicBindings.find(row=>[row.slug,row.historicalSlug].includes(snapshot.calculatorSlug));
 if(!binding)throw Error('Unsupported retained public identity');
 const historicalReturn=binding.masterId===204&&snapshot.calculatorSlug===binding.historicalSlug&&!Object.hasOwn(snapshot.input,'returnBoundary');
 const definition=historicalReturn?{inputSchema:returnRateImpact.inputSchema,calculate:(input:unknown)=>returnRateImpact.calculate(input)}:binding.definition;
 const parsed=definition.inputSchema.parse(snapshot.input);
 if(!sameRecordedJson(parsed,snapshot.input))throw Error('Recorded input must match exact parsed input');
 const expected=definition.calculate(parsed,{});
 if(!sameRecordedJson(expected,snapshot.output))throw Error('Recorded output differs from immutable v1');
 return {snapshot,engineId:binding.definition.id,engineVersion:1,scope:'Exact v1 forward agreement only; no approval or publication'};
}
