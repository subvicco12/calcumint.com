// @vitest-environment jsdom
import {getCertificationCandidateContent,categoryContent} from '@/calculators/public-content';
import{afterEach,it,expect,vi}from'vitest';
import{render,screen,fireEvent,cleanup}from'@testing-library/react';
import{CalculatorInteractive}from'./calculator-interactive';
import{calculatorRegistry}from'@/calculators/registry';
import{resolvePublicCalculatorRoute}from'@/calculators/public-route-readiness';
import{verifyRegisteredSnapshot}from'@/lib/registered-snapshot-verification';
vi.mock('./calculator-account-actions',()=>({CalculatorAccountActions:(p:{output:unknown;input:unknown})=><pre data-testid="account">{JSON.stringify(p)}</pre>}));
afterEach(cleanup);
it.each([[181,'subscription-pricing-calculator','100'],[201,'promotion-profitability-calculator','20']]as const)('wires retained %i engine, account capture and refusal',(id,slug,value)=>{
 render(<CalculatorInteractive slug={slug}/>);fireEvent.click(screen.getByText('Calculate'));
 expect(screen.getByTestId('account').textContent).toContain(id===181?'"price":100':'"incremental":20');
 const d=calculatorRegistry.getBySlug(slug)!;expect(d.id).toBe(`private.owner.${id}`);expect(d.reviewStatus).toBe('draft');
 expect(resolvePublicCalculatorRoute(d.category,slug,{state:'available',slugs:new Set()}).state).toBe('blocked');
 const saved=JSON.parse(screen.getByTestId('account').textContent!);expect(verifyRegisteredSnapshot(saved).engineId).toBe(d.id);
 expect(()=>verifyRegisteredSnapshot({...saved,output:{value}})).toThrow();expect(()=>verifyRegisteredSnapshot({...saved,calculatorVersion:2})).toThrow();
 fireEvent.change(screen.getByLabelText('Currency'),{target:{value:''}});expect(screen.getByTestId('account').textContent).toContain('"output":null');
 fireEvent.click(screen.getByText('Calculate'));expect(screen.getByRole('alert').textContent).toContain('Currency');
});
it('integrates supplied-exponent race engine without prediction assumptions',()=>{
 render(<CalculatorInteractive slug="race-time-predictor"/>);
 for(const[label,value]of[['Reference distance (m)','5000'],['Target distance (m)','10000'],['Reference time (s)','1500'],['Model exponent','2'],['Calibration reference','Supplied scenario']])fireEvent.change(screen.getByLabelText(label),{target:{value}});
 fireEvent.click(screen.getByText('Calculate'));const saved=JSON.parse(screen.getByTestId('account').textContent!);expect(saved.output.targetTimeSeconds).toBe(6000);expect(verifyRegisteredSnapshot(saved).engineId).toBe('private.sports.supplied-exponent-race-time');
 fireEvent.change(screen.getByLabelText('Model exponent'),{target:{value:''}});expect(screen.getByTestId('account').textContent).toContain('"output":null');fireEvent.click(screen.getByText('Calculate'));expect(screen.getByRole('alert').textContent).toContain('Model exponent');
 const d=calculatorRegistry.getBySlug('race-time-predictor')!;expect(resolvePublicCalculatorRoute(d.category,d.slug,{state:'available',slugs:new Set()}).state).toBe('blocked');
});

it.each(['subscription-pricing-calculator','promotion-profitability-calculator','race-time-predictor'])('prepares governed content for %s without publication',(slug)=>{const d=calculatorRegistry.getBySlug(slug)!;const c=getCertificationCandidateContent(slug)!;expect(c.category).toBe(d.category);expect(Object.hasOwn(categoryContent,c.category)).toBe(true);expect(d.reviewStatus).toBe('draft');});
