// @vitest-environment jsdom
import {afterEach,describe,expect,it,vi} from 'vitest';
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import {runCalculator} from '@/calculators/engine';
import {conversionPublicationDefinitions} from '@/lib/publication20/conversions';
import type {ScenarioDisplayMetadata} from '@/lib/scenario-display-metadata';
const state=vi.hoisted(()=>({plan:'free',account:null as null|{calculatorSlug:string;calculatorVersion:number;input:Record<string,unknown>;output:Record<string,unknown>|null;scenarioDisplayMetadata?:ScenarioDisplayMetadata;exportMethodology?:string}}));
vi.mock('./use-calculator-plan',()=>({useCalculatorPlan:()=>state.plan}));
vi.mock('./calculator-account-actions',()=>({CalculatorAccountActions:(props:NonNullable<typeof state.account>)=>{state.account=props;return <button disabled={!props.output}>Account capture fixture</button>;}}));
import {Publication20Tool} from './publication20-tool';
import {CalculatorInteractive} from './calculator-interactive';
afterEach(()=>{cleanup();state.account=null;});
const capturedOutput=()=>state.account?.output;
describe('exact existing converter interfaces',()=>{
 it.each(['free','pro','business'])('wires all15 immutable engines, methodology, sources and account/scenario units on %s',plan=>{
  state.plan=plan;
  for(const entry of conversionPublicationDefinitions){const {definition}=entry;render(<CalculatorInteractive slug={definition.slug}/>);expect(document.querySelector('[data-publication20-slug]')?.getAttribute('data-publication20-slug')).toBe(definition.slug);expect(state.account).not.toBeNull();const account=state.account!;expect(account.calculatorSlug).toBe(definition.slug);expect(account.calculatorVersion).toBe(1);expect(account.output).toEqual(runCalculator(definition,account.input).output);expect(account.scenarioDisplayMetadata?.outputs.result.unit).toBe(account.input.toUnit);expect(document.querySelector('[data-publication20-result]')?.getAttribute('data-publication20-result')).toBe(String(account.output!.result));for(const field of entry.fields)expect(screen.getByLabelText(field.label)).toBeTruthy();for(const source of definition.sources)expect(screen.getByRole('link',{name:source.label})).toBeTruthy();expect(screen.getByText('Methodology',{selector:'summary'}).parentElement?.textContent).toContain(definition.formulas[0].expression);cleanup();state.account=null;}
 });
 it('refuses blank, malformed, nonfinite and lossy drafts immediately, then recovers genuine zero',()=>{render(<Publication20Tool slug="length-converter"/>);const field=screen.getByLabelText('Value');for(const text of ['','bad','0x10','Infinity','NaN','9007199254740993','1e-9999']){fireEvent.change(field,{target:{value:text}});expect(state.account?.output).toBeNull();expect(screen.getByRole('alert')).toBeTruthy();expect(field.getAttribute('aria-invalid')).toBe('true');expect(screen.getByRole('button',{name:'Account capture fixture'}).hasAttribute('disabled')).toBe(true);}fireEvent.change(field,{target:{value:'0'}});expect(state.account?.output).toEqual({result:0});expect(screen.queryByRole('alert')).toBeNull();expect(screen.getByRole('button',{name:'Account capture fixture'}).hasAttribute('disabled')).toBe(false);});
 it('refuses a nonzero linear input that the old engine underflows to zero without changing that engine',()=>{render(<Publication20Tool slug="length-converter"/>);fireEvent.change(screen.getByLabelText('Value'),{target:{value:'5e-324'}});expect(state.account?.output).toBeNull();expect(screen.getByRole('alert').textContent).toMatch(/precision|zero|underflow/i);fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'m'}});expect(state.account?.output).toBeNull();expect(screen.getByRole('alert').textContent).toMatch(/subnormal|precision/i);fireEvent.change(screen.getByLabelText('Value'),{target:{value:'1e-300'}});expect(state.account?.output).toEqual({result:1e-300});});
 it('accepts legitimate affine zero and updates the selected output unit for scenario metadata',()=>{render(<Publication20Tool slug="temperature-converter"/>);fireEvent.change(screen.getByLabelText('From unit'),{target:{value:'c'}});fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'k'}});fireEvent.change(screen.getByLabelText('Value'),{target:{value:'-273.15'}});expect(state.account?.output).toEqual({result:0});expect(state.account?.scenarioDisplayMetadata?.inputs.value.unit).toBe('c');expect(state.account?.scenarioDisplayMetadata?.outputs.result.unit).toBe('k');});
 it('discloses OWN-427 algebraic scope visibly and preserves below-absolute-zero conversion',()=>{render(<Publication20Tool slug="temperature-converter"/>);expect(document.querySelector('[data-temperature-scope]')?.textContent).toContain('does not establish physical feasibility');fireEvent.change(screen.getByLabelText('From unit'),{target:{value:'c'}});fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'k'}});fireEvent.change(screen.getByLabelText('Value'),{target:{value:'-300'}});expect(state.account?.calculatorVersion).toBe(1);expect(state.account?.exportMethodology).toContain('does not establish physical feasibility');expect(state.account?.output?.result).toBeCloseTo(-26.85,12);expect(screen.queryByRole('alert')).toBeNull();expect((screen.getByLabelText('Value') as HTMLInputElement).value).toBe('-300');});
 it('resets state across exact converter identities and retains unknown slug refusal',()=>{const view=render(<Publication20Tool slug="length-converter"/>);fireEvent.change(screen.getByLabelText('Value'),{target:{value:'123'}});view.rerender(<Publication20Tool slug="area-converter"/>);expect((screen.getByLabelText('Value') as HTMLInputElement).value).toBe('1');view.rerender(<Publication20Tool slug="unlisted"/>);expect(screen.getByRole('alert').textContent).toMatch(/unavailable/i);});
 it('keeps existing technology controls while rejecting lossy decimal entry and positive underflow',()=>{render(<CalculatorInteractive slug="bandwidth-calculator"/>);const field=screen.getByLabelText('Data (MB)');fireEvent.change(field,{target:{value:'9007199254740993'}});expect(state.account?.output).toBeNull();fireEvent.change(field,{target:{value:'100'}});expect(state.account?.output?.value).toBe(80);cleanup();state.account=null;render(<CalculatorInteractive slug="data-transfer-calculator"/>);fireEvent.change(screen.getByLabelText('Bandwidth (Mbps)'),{target:{value:'5e-324'}});fireEvent.change(screen.getByLabelText('Time (s)'),{target:{value:'1'}});expect(capturedOutput()).toBeNull();});
});
it.each(['free','pro','business'])('keeps #440 single math and raw precision with bounded batch entitlement on %s',plan=>{state.plan=plan;render(<Publication20Tool slug="frequency-converter"/>);fireEvent.change(screen.getByLabelText('From unit'),{target:{value:'hz'}});fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'hz'}});fireEvent.change(screen.getByLabelText('Value'),{target:{value:'0.01001'}});expect(state.account?.output?.result).toBe(0.01001);expect(document.querySelector('.final-calculator-renderer .result-box strong')?.textContent).toBe('0.01 Hz');expect(screen.getByRole('table',{name:'Conversion reconciliation'}).textContent).toContain('0.01001');expect(screen.getByText(/headline may be rounded/)).toBeTruthy();if(plan==='free'){expect(screen.queryByLabelText('Batch values, one per line')).toBeNull();return;}fireEvent.change(screen.getByLabelText('Batch values, one per line'),{target:{value:'2\n3'}});fireEvent.click(screen.getByRole('button',{name:'Calculate batch'}));fireEvent.click(screen.getByRole('button',{name:'Use row 2 in calculator'}));expect((screen.getByLabelText('Value') as HTMLInputElement).value).toBe('3');expect(state.account?.output?.result).toBe(3);});
it('uses SI frequency symbols for human labels while retaining original account unit IDs',()=>{state.plan='free';render(<Publication20Tool slug="frequency-converter"/>);expect(screen.getAllByRole('option',{name:'Hz'})[0].getAttribute('value')).toBe('hz');expect(screen.getAllByRole('option',{name:'kHz'})[0].getAttribute('value')).toBe('khz');expect(screen.getAllByRole('option',{name:'MHz'})[0].getAttribute('value')).toBe('mhz');expect(screen.getAllByRole('option',{name:'GHz'})[0].getAttribute('value')).toBe('ghz');expect(state.account?.input.toUnit).toBe('khz');expect(state.account?.scenarioDisplayMetadata?.outputs.result.unit).toBe('khz');expect(state.account?.scenarioDisplayMetadata?.inputs.value.unit).toBe('hz');expect(screen.getByRole('table').textContent).toContain('kHz');});
it('keeps other converters unit labels unchanged',()=>{state.plan='free';render(<Publication20Tool slug="power-converter"/>);expect(screen.getAllByRole('option',{name:'mw'})[0].getAttribute('value')).toBe('mw');expect(screen.queryByRole('option',{name:'MHz'})).toBeNull();});

it.each([['energy-converter','thermochemical'],['data-storage-converter','SI symbol is kB']])('carries the exact v1 convention into UI and export/scenario methodology for %s',(slug,disclosure)=>{state.plan='free';render(<Publication20Tool slug={slug}/>);expect(screen.getByText('Methodology',{selector:'summary'}).parentElement?.textContent).toContain(disclosure);expect(state.account?.exportMethodology).toContain(disclosure);if(slug==='data-storage-converter'){fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'KB'}});expect(state.account?.input.toUnit).toBe('KB');expect(state.account?.scenarioDisplayMetadata?.outputs.result.unit).toBe('KB');}});

it('links #440 refused precision to the value without leaving a capturable result, and recovers through a unit change',()=>{
 state.plan='pro';
 render(<Publication20Tool slug="frequency-converter"/>);
 const value=screen.getByLabelText('Value');
 fireEvent.change(screen.getByLabelText('From unit'),{target:{value:'hz'}});
 fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'ghz'}});
 fireEvent.change(value,{target:{value:'1e-308'}});
 expect(capturedOutput()).toBeNull();
 expect(value.getAttribute('aria-invalid')).toBe('true');
 expect(document.getElementById(value.getAttribute('aria-describedby')!)).toBe(screen.getByRole('alert'));
 expect((value as HTMLInputElement).value).toBe('1e-308');
 fireEvent.change(value,{target:{value:'1e-300'}});
 expect(capturedOutput()).toBeNull();
 fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'hz'}});
 expect(capturedOutput()).toEqual({result:1e-300});
 expect(value.getAttribute('aria-invalid')).toBe('false');
 expect(value.hasAttribute('aria-describedby')).toBe(false);
 expect(state.account?.calculatorVersion).toBe(1);
});

it.each(['energy-converter','power-converter'])('swaps %s unit selections without rounding or replacing entered value',slug=>{
 state.plan='free';render(<Publication20Tool slug={slug}/>);
 const value=screen.getByLabelText('Value') as HTMLInputElement;
 fireEvent.change(value,{target:{value:'0.01001'}});
 const from=(screen.getByLabelText('From unit') as HTMLSelectElement).value,to=(screen.getByLabelText('To unit') as HTMLSelectElement).value;
 fireEvent.click(screen.getByRole('button',{name:'Swap units'}));
 expect((screen.getByLabelText('From unit') as HTMLSelectElement).value).toBe(to);
 expect((screen.getByLabelText('To unit') as HTMLSelectElement).value).toBe(from);
 expect(value.value).toBe('0.01001');expect(state.account?.input).toMatchObject({value:0.01001,fromUnit:to,toUnit:from});
 fireEvent.change(value,{target:{value:''}});fireEvent.click(screen.getByRole('button',{name:'Swap units'}));expect(state.account?.output).toBeNull();expect(value.value).toBe('');
});
it.each(['energy-converter','power-converter'])('links %s numeric-range refusal to its value field',slug=>{
 state.plan='free';render(<Publication20Tool slug={slug}/>);const value=screen.getByLabelText('Value');
 fireEvent.change(value,{target:{value:'1e-310'}});expect(state.account?.output).toBeNull();expect(value.getAttribute('aria-invalid')).toBe('true');expect(document.getElementById(value.getAttribute('aria-describedby')!)).toBe(screen.getByRole('alert'));
 fireEvent.change(value,{target:{value:'1'}});expect(screen.queryByRole('alert')).toBeNull();expect(value.getAttribute('aria-invalid')).toBe('false');
});
