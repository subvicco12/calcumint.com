// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { PublicRaceTimeTool } from './public-race-time-tool';
import { suppliedExponentRaceTime } from '@/calculators/private-supplied-forecast-models';

afterEach(cleanup);

const labels = ['Reference distance (m)', 'Target distance (m)', 'Reference time (s)', 'Model exponent', 'Calibration reference'];
const inputs = ['5000', '10000', '1500', '2', 'Supplied test calibration'];

it('uses the existing v1 scenario and shows the supplied exponent and reference', () => {
    expect(suppliedExponentRaceTime).toMatchObject({ masterId: 522, id: 'private.sports.supplied-exponent-race-time', version: 1 });
    render(<PublicRaceTimeTool />);
    labels.forEach((label, i) => fireEvent.change(screen.getByLabelText(label), { target: { value: inputs[i] } }));
    fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));
    expect(screen.getByRole('status').textContent).toContain('6000 seconds');
    expect(screen.getByText('Supplied calibration reference: Supplied test calibration')).toBeTruthy();
});

it('refuses a lossy distance and missing exponent, clears stale results, and recovers', () => {
    render(<PublicRaceTimeTool />);
    const controls = labels.map(label => screen.getByLabelText(label));
    const change = (i: number, value: string) => fireEvent.change(controls[i], { target: { value } });
    const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));
    inputs.forEach((value, i) => change(i, value));
    submit();
    expect(screen.getByRole('status')).toBeTruthy();

    change(1, '1000000.00000000001');
    expect(screen.queryByRole('status')).toBeNull();
    submit();
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(document.activeElement).toBe(controls[1]);
    expect(controls[1].getAttribute('aria-invalid')).toBe('true');

    change(1, '1000000');
    change(3, '');
    submit();
    expect(document.activeElement).toBe(controls[3]);
    expect(screen.queryByRole('status')).toBeNull();
    change(3, '1');
    submit();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('status').textContent).toContain('300000 seconds');
});
