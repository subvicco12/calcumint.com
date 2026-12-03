// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {CalculatorInteractive} from './calculator-interactive';
import {calendarContracts} from '@/lib/worker1-calendar-20261119/cohort';
import {calculatorRegistry} from '@/calculators/registry';
import {resolvePublicCalculatorRoute} from '@/calculators/public-route-readiness';
describe('Calendar shared dispatcher integration, no publication activation',()=>{
 it.each(calendarContracts)('dispatches catalog $catalogId to the existing form',c=>{const html=renderToStaticMarkup(<CalculatorInteractive slug={c.slug}/>);expect(html).not.toContain('does not yet have a public interface');expect((html.match(/<input/g)||[]).length).toBe(c.fields.length);expect(html).toContain('Calculate');expect(html).toContain(c.title);});
 it.each(calendarContracts)('retains unpublished/unavailable denial for catalog $catalogId',c=>{const d=calculatorRegistry.getById(c.engineId)!;expect(d.version).toBe(c.version);for(const state of ['available','unavailable'] as const)expect(resolvePublicCalculatorRoute(d.category,c.slug,{state,slugs:new Set()}).state).toBe('blocked');});
});
