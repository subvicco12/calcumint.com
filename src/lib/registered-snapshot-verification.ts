import {energyContracts,verifyElectricalEnergySnapshot} from './sole-electrical-energy-20261119/cohort';
import {everydayContracts,verifyEverydaySnapshot} from './worker3-everyday-sports-20261118/cohort';
import {calendarContracts,verifyCalendarSnapshot} from './worker1-calendar-20261119/cohort';
import {unifiedPublicBindings} from '@/calculators/unified-public-bindings';
import {verifyUnifiedPublicSnapshot} from './unified-public-replay';
import {mechanicsContract,verifyMechanicsSnapshot} from "./worker1-mechanics-20261118/cohort";
import {physicsQuantityContracts,verifyPhysicsQuantitySnapshot} from "./worker1-waves-circuits-20261118/cohort";
import {statisticsContracts,verifyStatisticsSnapshot} from './statistics-integration-20261117/cohort';
import {constructionContracts,verifyConstructionSnapshot} from './worker1-construction-20261116/cohort';
import {nextEngineeringContracts,verifyNextEngineeringSnapshot} from './calculator-factory/completion/next-engineering';
import {verifyCookingSnapshot} from './cooking-snapshot-verification';
import {technologyReplayBindings,verifyTechnologySnapshot} from './technology-snapshot-verification';
import {launchReplaySlugs,verifyLaunchSnapshot} from './launch-snapshot-verification';
import {batch22PhysicsReplayBindings,verifyBatch22PhysicsSnapshot} from './batch22-physics-replay';
import {copyCalculationData} from './calculation-snapshot';
import {batch21ReplayBindings,verifyBatch21Snapshot} from './batch21-snapshot-replay';
import {verifyRegisteredSnapshot as verifyOriginalRegisteredSnapshot} from './registered-snapshot-replay';
import {verifyWorkerCScienceSnapshot} from './science-worker-c-snapshot-verification';
import {verifySurfaceAreaSnapshot} from './surface-area-snapshot-verification';
import {verifyCidrSnapshot} from './technology-cidr-snapshot-verification';

/** Add explicit current contracts while preserving the original verifier unchanged. */
export function verifyRegisteredSnapshot(raw:unknown){
 const clean=copyCalculationData({value:raw},{}).input.value;
 const slug=clean&&typeof clean==='object'&&!Array.isArray(clean)?(clean as Record<string,unknown>).calculatorSlug:undefined;
 if(energyContracts.some(row=>row.slug===slug))return verifyElectricalEnergySnapshot(clean);
 if(everydayContracts.some(row=>row.slug===slug))return verifyEverydaySnapshot(clean);
 if(calendarContracts.some(row=>row.slug===slug))return verifyCalendarSnapshot(clean);
 if(unifiedPublicBindings.some(row=>slug===row.slug||slug===row.historicalSlug))return verifyUnifiedPublicSnapshot(clean);
 if([307,309,311].some(id=>slug===mechanicsContract(id).slug))return verifyMechanicsSnapshot(clean);
 if(physicsQuantityContracts.some(row=>row.catalogId>=312&&row.catalogId<=315&&row.slug===slug))return verifyPhysicsQuantitySnapshot(clean);
 if(constructionContracts.some(row=>row.slug===slug))return verifyConstructionSnapshot(clean);
 if(nextEngineeringContracts.some(row=>row.slug===slug))return verifyNextEngineeringSnapshot(clean);
 if(statisticsContracts.some(row=>row.slug===slug))return verifyStatisticsSnapshot(clean as Parameters<typeof verifyStatisticsSnapshot>[0]);
 if(slug==='cooking-measurement-converter')return verifyCookingSnapshot(clean);
 if(slug==='molarity-calculator'||slug==='moles-calculator'||slug==='dilution-calculator')return verifyWorkerCScienceSnapshot(clean);
 if(slug==='surface-area-calculator')return verifySurfaceAreaSnapshot(clean);
 if(slug==='cidr-calculator')return verifyCidrSnapshot(clean);
 if(technologyReplayBindings.some(binding=>binding.slug===slug))return verifyTechnologySnapshot(clean);
 if(typeof slug==='string'&&launchReplaySlugs.includes(slug))return verifyLaunchSnapshot(clean);
 if(batch22PhysicsReplayBindings.some(binding=>binding.slug===slug))return verifyBatch22PhysicsSnapshot(clean);
 return batch21ReplayBindings.some(binding=>binding.slug===slug)?verifyBatch21Snapshot(clean):verifyOriginalRegisteredSnapshot(clean);
}
