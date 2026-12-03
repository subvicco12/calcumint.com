'use client';

import { useId, useState, type FormEvent } from 'react';
import { suppliedExponentRaceTime } from '@/calculators/private-supplied-forecast-models';
import { requiredCalculatorNumber } from '@/lib/registered-input-successor';
import { FinalCalculatorRenderer } from './final-calculator-renderer';

const fields = [
    ['referenceDistanceMetres', 'Reference distance (m)', '1 to 1,000,000 metres'],
    ['targetDistanceMetres', 'Target distance (m)', '1 to 1,000,000 metres'],
    ['referenceTimeSeconds', 'Reference time (s)', '1 to 10,000,000 seconds'],
    ['exponent', 'Model exponent', '0.1 to 3, supplied by you'],
    ['calibrationReference', 'Calibration reference', 'Describe where your exponent comes from.'],
] as const;

export function PublicRaceTimeTool({onSnapshot}:{onSnapshot?:(input:Record<string,unknown>|null,output:Record<string,unknown>|null)=>void}={}) {
    const id = useId();
    const [result, setResult] = useState<ReturnType<typeof suppliedExponentRaceTime.calculate> | null>(null);
    const [error, setError] = useState<{ key: string; message: string } | null>(null);

    function clear() {
        onSnapshot?.(null,null);
        setResult(null);
        setError(null);
    }

    function calculate(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        clear();
        const form = event.currentTarget;
        const data = new FormData(form);
        const input = Object.fromEntries(fields.map(([key]) => {
            const text = String(data.get(key) ?? '').trim();
            return [key, key === 'calibrationReference' ? text : text.length <= 32 && /^\d+(?:\.\d+)?$/.test(text) ? requiredCalculatorNumber(text) : NaN];
        }));
        const parsed = suppliedExponentRaceTime.inputSchema.safeParse(input);
        if (!parsed.success) {
            const field = fields.find(([key]) => key === parsed.error.issues[0]?.path[0]);
            if (field) {
                const [key, label, hint] = field;
                setError({ key, message: `${label}: enter a valid value. ${hint}` });
                const control = form.elements.namedItem(key);
                if (control instanceof HTMLElement) control.focus();
            }
            return;
        }
        const output=suppliedExponentRaceTime.calculate(parsed.data);
        setResult(output);
        onSnapshot?.(parsed.data,output);
    }

    return <section aria-label="Race Time Predictor" className="calculator-ui" style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
        <p id={`${id}-scope`}>Compare race-time scenarios using your own exponent. This model does not predict individual performance or supply a prediction interval.</p>
        <form aria-label="Race Time Predictor" aria-describedby={`${id}-scope`} onSubmit={calculate} onChange={clear} noValidate>
            {fields.map(([key, label, hint]) => <div className="field" key={key}>
                <label htmlFor={`${id}-input-${key}`}>{label}</label>
                <input id={`${id}-input-${key}`} type="text" name={key} required inputMode={key === 'calibrationReference' ? 'text' : 'decimal'}
                    aria-invalid={error?.key === key || undefined}
                    aria-describedby={`${id}-${key}${error?.key === key ? ` ${id}-error` : ''}`}
                    style={{ minWidth: 0, maxWidth: '100%', minHeight: 44 }} />
                <small id={`${id}-${key}`}>{hint}</small>
            </div>)}
            <button type="submit" style={{ minHeight: 44 }}>Calculate</button>
        </form>
        {error && <p id={`${id}-error`} role="alert">{error.message}</p>}
        {result && <>
            <FinalCalculatorRenderer result={{
                primaryResult: { id: 'targetTimeSeconds', label: 'Modelled target time (binary64 approximation)', value: String(result.targetTimeSeconds), unit: 'seconds' },
                metrics: [{ id: 'exponent', label: 'Supplied exponent', value: String(result.exponent) }],
                methodology: suppliedExponentRaceTime.methodology,
            }} />
            <p>Supplied calibration reference: {result.calibrationReference}</p>
        </>}
    </section>;
}
