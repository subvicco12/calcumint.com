import { mechanicsWorkflows } from './worker1-mechanics-20261118/cohort';

type PhysicsCaptureOutput = { value: number; steps: readonly string[] };

const work = mechanicsWorkflows(307);
const kineticEnergy = mechanicsWorkflows(309);

/** Public live input follows the existing private capture boundary.
 * Historical records continue to use the immutable v1 verifier.
 */
export function capturePublicWork(force: string, distance: string, angleDegrees: string) {
    return work.execute({ force, distance, angleDegrees }).snapshot as ReturnType<typeof work.execute>['snapshot'] & { output: PhysicsCaptureOutput };
}

export function capturePublicKineticEnergy(mass: string, velocity: string) {
    return kineticEnergy.execute({ mass, velocity }).snapshot as ReturnType<typeof kineticEnergy.execute>['snapshot'] & { output: PhysicsCaptureOutput };
}

export function publicPhysicsRefusal(kind: 'work' | 'kinetic', error: unknown): string {
    const message = error instanceof Error ? error.message : '';
    if (kind === 'work' && message.startsWith('Perpendicular force')) {
        return 'A perpendicular force does zero work. The v1 calculation returns a rounding residual for these inputs, so no result can be captured.';
    }
    if (message.includes('capture range') || message.includes('nonzero magnitude')) {
        return 'Enter finite quantities within the supported numerical range. Nonzero inputs must have magnitude at least 1e-90.';
    }
    return kind === 'work'
        ? 'Enter nonnegative force and distance, and an angle from 0 to 180 degrees.'
        : 'Enter nonnegative mass and speed as finite decimal numbers.';
}
