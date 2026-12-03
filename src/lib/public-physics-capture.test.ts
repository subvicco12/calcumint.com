import { describe, expect, it } from 'vitest';
import { runCalculator } from '@/calculators/engine';
import { kineticEnergyCalculator, workCalculator } from '@/calculators/physics/catalog-batch-1';
import { verifyMechanicsSnapshot } from './worker1-mechanics-20261118/cohort';
import { capturePublicKineticEnergy, capturePublicWork, publicPhysicsRefusal } from './public-physics-capture';

describe('exact public Physics v1 capture', () => {
    it('retains signed work and accepts genuine zero', () => {
        expect(capturePublicWork('10', '3', '180')).toMatchObject({
            calculatorSlug: 'work-calculator', calculatorVersion: 1, output: { value: -30 },
        });
        expect(capturePublicWork('0', '3', '90').output.value).toBe(0);
        expect(() => capturePublicWork('10', '3', '181')).toThrow();
    });

    it('refuses perpendicular residuals for new public captures and retains v1 replay', () => {
        const historical = runCalculator(workCalculator, { force: 10, distance: 3, angleDegrees: 90 });
        expect(historical.output.value).toBeGreaterThan(0);
        expect(() => capturePublicWork('10', '3', '90')).toThrow(/exactly zero work/);
        expect(publicPhysicsRefusal('work', new Error('Perpendicular force'))).toContain('does zero work');
        expect(verifyMechanicsSnapshot({
            calculatorSlug: historical.slug, calculatorVersion: historical.version,
            input: historical.input, output: historical.output,
        }).snapshot.output).toEqual(historical.output);
    });

    it('returns normal kinetic energy and accepts a stationary object', () => {
        expect(capturePublicKineticEnergy('2', '3')).toMatchObject({
            calculatorSlug: 'kinetic-energy-calculator', calculatorVersion: 1, output: { value: 9 },
        });
        expect(capturePublicKineticEnergy('2', '0').output.value).toBe(0);
        expect(capturePublicKineticEnergy('1e-90', '1e-90').output.value).toBeCloseTo(5e-271, 280);
    });

    it('refuses lossy, out-of-domain and underflow-risk kinetic inputs without rewriting historical zero', () => {
        const historical = runCalculator(kineticEnergyCalculator, { mass: 2, velocity: 1e-200 });
        expect(historical.output.value).toBe(0);
        for (const velocity of ['1e-200', '1e-500', '1.00000000000000001', '-1', '']) {
            expect(() => capturePublicKineticEnergy('2', velocity)).toThrow();
        }
        expect(verifyMechanicsSnapshot({
            calculatorSlug: historical.slug, calculatorVersion: historical.version,
            input: historical.input, output: historical.output,
        }).snapshot.output).toEqual(historical.output);
    });
});
