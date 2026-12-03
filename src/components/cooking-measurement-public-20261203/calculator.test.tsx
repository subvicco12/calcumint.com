// @vitest-environment jsdom
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import {afterEach,expect,it,vi} from 'vitest';
import {cookingMeasurementConverter} from '@/calculators/conversion/catalog-batch-4';
import {CookingMeasurementPublicCalculator} from './calculator';

afterEach(cleanup);
it('converts the v1 U.S. cup witness and clears it when the target changes',()=>{
 const execute=vi.fn((raw:Readonly<Record<string,string>>)=>({snapshot:{output:cookingMeasurementConverter.calculate({
  value:Number(raw.value),fromUnit:raw.fromUnit,toUnit:raw.toUnit,
 },{})}}));
 render(<CookingMeasurementPublicCalculator execute={execute}/>);
 const form=screen.getByRole('form',{name:'Cooking measurement inputs'});
 fireEvent.submit(form);
 expect(execute).toHaveBeenCalledWith({value:'1',fromUnit:'cup_us',toUnit:'ml'});
 expect(screen.getByLabelText('Calculation result').textContent).toContain('236.59 mL');
 fireEvent.change(screen.getByLabelText('To unit'),{target:{value:'fl_oz_us'}});
 expect(screen.queryByLabelText('Calculation result')).toBeNull();
 fireEvent.submit(form);
 expect(screen.getByLabelText('Calculation result').textContent).toContain('8 U.S. fl oz');
 expect(screen.queryByRole('option',{name:/imperial|gram|metric cup/i})).toBeNull();
});
it('requires a quantity, restores its focus and exposes capture refusal',()=>{
 const execute=vi.fn(()=>{throw Error('Enter a complete supported decimal');});
 render(<CookingMeasurementPublicCalculator execute={execute}/>);
 const quantity=screen.getByLabelText('Quantity');
 const form=screen.getByRole('form',{name:'Cooking measurement inputs'});
 fireEvent.change(quantity,{target:{value:''}});
 fireEvent.submit(form);
 expect(execute).not.toHaveBeenCalled();
 expect(document.activeElement).toBe(quantity);
 fireEvent.change(quantity,{target:{value:'1e'}});
 fireEvent.submit(form);
 expect(screen.getByRole('alert').textContent).toContain('supported decimal');
 expect(screen.queryByLabelText('Calculation result')).toBeNull();
});
