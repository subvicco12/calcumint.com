// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { hasPublicFoodTool, PublicFoodTool } from './public-food-tools';

afterEach(cleanup);
const cases = [
    ['recipe-scaling-calculator', ['Original servings', 'Target servings', 'Original ingredient quantity'], ['4', '10', '250'], '625'],
    ['serving-size-calculator', ['Total quantity', 'Servings'], ['1200', '6'], '200'],
    ['bakers-percentage-calculator', ['Ingredient weight (g)', 'Total flour weight (g)'], ['700', '1000'], '70 %'],
    ['dough-hydration-calculator', ['Water weight (g)', 'Total flour weight (g)'], ['715', '1000'], '71.5 %'],
    ['cake-pan-conversion-calculator', ['Original pan area', 'Target pan area', 'Original ingredient quantity'], ['64', '100', '200'], '312.5'],
    ['nutrition-scaling-calculator', ['Nutrient amount per serving', 'Servings'], ['12', '2.5'], '30'],
] as const;

it.each(cases)('%s calculates, refuses invalid input and recovers', (slug, labels, inputs, expected) => {
    render(<PublicFoodTool slug={slug} />);
    const controls = labels.map(label => screen.getByLabelText(label));
    const change = (index: number, value: string) => fireEvent.change(controls[index], { target: { value } });
    const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));
    inputs.forEach((value, index) => change(index, value));
    submit();
    expect(screen.getByRole('status').querySelector('strong')?.textContent).toBe(expected);

    change(0, '-1');
    expect(screen.queryByRole('status')).toBeNull();
    submit();
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(controls[0].getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(controls[0]);
    change(0, inputs[0]);
    submit();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('status').querySelector('strong')?.textContent).toBe(expected);
});

it('refuses zero divisors, lossy input and leaves unassigned or unbound slugs outside dispatch', () => {
    render(<PublicFoodTool slug="serving-size-calculator" />);
    fireEvent.change(screen.getByLabelText('Total quantity'), { target: { value: '1' } });
    for (const value of ['0', '1.00000000000000001', '1e-500']) {
        fireEvent.change(screen.getByLabelText('Servings'), { target: { value } });
        fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));
        expect(screen.getByRole('alert')).toBeTruthy();
        expect(screen.queryByRole('status')).toBeNull();
    }
    for (const slug of ['cooking-time-adjustment-calculator', 'kitchen-unit-converter', 'coffee-ratio-calculator']) {
        expect(hasPublicFoodTool(slug)).toBe(false);
    }
});
