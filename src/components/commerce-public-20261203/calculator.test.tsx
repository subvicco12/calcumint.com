// @vitest-environment jsdom
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import {afterEach,expect,it,vi} from 'vitest';
import {CommercePublicCalculator} from './calculator';
afterEach(cleanup);
it('passes only the selected pricing mode and preserves supplied units',()=>{
 const calculate=vi.fn(()=>({price:100}));
 render(<CommercePublicCalculator catalogId={181} calculate={calculate} parseDecimal={Number}/>);
 const form=screen.getByRole('form');
 fireEvent.submit(form);
 expect(calculate).toHaveBeenCalledWith({mode:'markup',currency:'USD',period:'month',cost:80,markupPercent:25});
 expect(screen.getByLabelText('Calculation result').textContent).toContain('100 USD per month');
 fireEvent.change(screen.getByLabelText('Pricing method'),{target:{value:'target-margin'}});
 expect(screen.queryByLabelText('Calculation result')).toBeNull();
 fireEvent.submit(form);
 expect(calculate).toHaveBeenLastCalledWith({mode:'target-margin',currency:'USD',period:'month',cost:80,targetMarginPercent:20});
});
it('passes promotion totals as explicit scenario cost lines and refuses a blank amount',()=>{
 const calculate=vi.fn(()=>({before:40,promotion:60,incremental:20}));
 render(<CommercePublicCalculator catalogId={201} calculate={calculate} parseDecimal={Number}/>);
 const form=screen.getByRole('form');
 fireEvent.submit(form);
 expect(calculate).toHaveBeenCalledWith({mode:'contribution',currency:'USD',period:'month',unit:'item',
 before:{revenue:100,units:10,costs:[{name:'Supplied baseline costs',amount:60}]},
 promotion:{revenue:150,units:20,costs:[{name:'Supplied promotion costs',amount:90}]}});
 expect(screen.getByLabelText('Calculation result').textContent).toContain('20 USD');
 const input=screen.getByLabelText('Promotion revenue');
 fireEvent.change(input,{target:{value:''}});
 fireEvent.submit(form);
 expect(calculate).toHaveBeenCalledTimes(1);
 expect(screen.getByRole('alert').textContent).toContain('Promotion revenue');
 expect(document.activeElement).toBe(input);
});
