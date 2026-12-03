'use client';

import {copyCalculationData} from '@/lib/calculation-snapshot';
import {CalculatorAccountActions} from './calculator-account-actions';
import { useId, useState, type FormEvent } from 'react';
import { runCalculator } from '@/calculators/engine';
import type { CalculatorDefinition } from '@/calculators/types';
import { bakersPercentageCalculator, doughHydrationCalculator } from '@/calculators/food/catalog-batch-1';
import { coffeeRatioCalculator,waterToRiceRatioCalculator,nutritionScalingCalculator, recipeScalingCalculator, servingSizeCalculator } from '@/calculators/food/catalog-batch-2';
import { cakePanConversionCalculator } from '@/calculators/food/catalog-batch-3';
import { requiredCalculatorNumber } from '@/lib/registered-input-successor';
import { FinalCalculatorRenderer } from './final-calculator-renderer';

type Field = { key: string; label: string; positive?: boolean };

function profile<I extends Record<string, number>>(
    definition: CalculatorDefinition<I, { value: number }>,
    fields: readonly (Field & { key: keyof I & string })[],
    resultLabel: string,
    units: string,
    outputUnit?: string,
) {
    return {
        definition, fields, resultLabel, units, outputUnit,
        calculate: (input: Record<string, number>) => runCalculator(definition, input).output,
    };
}

const tools = [
    profile(coffeeRatioCalculator,[{key:'waterGrams',label:'Water mass (g)'},{key:'waterToCoffeeRatio',label:'Supplied water-to-coffee mass ratio',positive:true}],'Coffee mass','Supply your own mass ratio. No preferred brewing ratio or safety process is prescribed.','g'),
    profile(waterToRiceRatioCalculator,[{key:'riceAmount',label:'Rice amount'},{key:'waterPerRiceUnit',label:'Supplied water amount per rice unit'}],'Water amount','Use consistent supplied units and ratio. This is quantity arithmetic, not cooking time, doneness or food-safety guidance.'),
    profile(recipeScalingCalculator, [
        { key: 'originalServings', label: 'Original servings', positive: true },
        { key: 'targetServings', label: 'Target servings' },
        { key: 'originalQuantity', label: 'Original ingredient quantity' },
    ], 'Scaled ingredient quantity', 'The result uses the same unit as the original ingredient quantity.'),
    profile(servingSizeCalculator, [
        { key: 'totalQuantity', label: 'Total quantity' },
        { key: 'servings', label: 'Servings', positive: true },
    ], 'Quantity per serving', 'The result uses the entered quantity unit per serving.'),
    profile(bakersPercentageCalculator, [
        { key: 'ingredientWeightGrams', label: 'Ingredient weight (g)' },
        { key: 'flourWeightGrams', label: 'Total flour weight (g)', positive: true },
    ], 'Baker’s percentage', 'Enter both weights in grams.', '%'),
    profile(doughHydrationCalculator, [
        { key: 'waterWeightGrams', label: 'Water weight (g)' },
        { key: 'flourWeightGrams', label: 'Total flour weight (g)', positive: true },
    ], 'Dough hydration', 'Enter both weights in grams.', '%'),
    profile(cakePanConversionCalculator, [
        { key: 'originalPanArea', label: 'Original pan area', positive: true },
        { key: 'targetPanArea', label: 'Target pan area', positive: true },
        { key: 'originalIngredientQuantity', label: 'Original ingredient quantity' },
    ], 'Scaled ingredient quantity', 'Use the same square unit for both pan areas. The result uses the entered ingredient unit.'),
    profile(nutritionScalingCalculator, [
        { key: 'nutrientAmountPerServing', label: 'Nutrient amount per serving' },
        { key: 'servings', label: 'Servings' },
    ], 'Total nutrient amount', 'The result uses the entered nutrient unit, such as mg or g.'),
];

export function hasPublicFoodTool(slug: string) {
    return tools.some(({ definition }) => definition.slug === slug && definition.version === 1);
}

export function PublicFoodTool({ slug }: { slug: string }) {
    const tool = tools.find(({ definition }) => definition.slug === slug && definition.version === 1);
    return tool ? <FoodForm key={slug} tool={tool} /> : null;
}

function FoodForm({ tool }: { tool: typeof tools[number] }) {
    const id = useId();
    const [result, setResult] = useState<number | null>(null);
    const [captured,setCaptured]=useState<ReturnType<typeof copyCalculationData>|null>(null);
    const [error, setError] = useState('');
    const [invalidField, setInvalidField] = useState('');
    const { definition, fields } = tool;

    function clear() {
        setCaptured(null);
        setResult(null);
        setError('');
        setInvalidField('');
    }

    function calculate(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        clear();
        const form = event.currentTarget;
        const data = new FormData(form);
        const input: Record<string, number> = {};
        for (const field of fields) {
            const raw = String(data.get(field.key) ?? '').trim();
            const value = raw.length <= 128 ? requiredCalculatorNumber(raw) : NaN;
            if (!Number.isFinite(value) || value < 0 || (field.positive && value === 0)) {
                setError(`${field.label}: enter a ${field.positive ? 'positive' : 'nonnegative'} finite decimal within supported precision.`);
                setInvalidField(field.key);
                const control = form.elements.namedItem(field.key);
                if (control instanceof HTMLElement) control.focus();
                return;
            }
            input[field.key] = value;
        }
        try {
            const output=tool.calculate(input);
            const saved=copyCalculationData(input,output);
            setCaptured(saved);
            setResult(output.value);
        } catch {
            setError('The calculation is outside the supported input or result range.');
        }
    }

    return <section className="calculator-ui" aria-label={definition.title} style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
        <p>{definition.formulas[0].description}</p>
        <form aria-label={definition.title} aria-describedby={`${id}-units`} onSubmit={calculate} onChange={clear} noValidate>
            <p id={`${id}-units`}>{tool.units}</p>
            {fields.map(field => <label className="field" key={field.key}>
                <span>{field.label}</span>
                <input name={field.key} type="text" inputMode="decimal" required autoComplete="off"
                    aria-invalid={invalidField === field.key || undefined}
                    aria-describedby={invalidField === field.key ? `${id}-error` : undefined}
                    style={{ minWidth: 0, maxWidth: '100%', minHeight: 44 }} />
            </label>)}
            <button type="submit" style={{ minHeight: 44 }}>Calculate</button>
        </form>
        {error && <p id={`${id}-error`} role="alert">{error}</p>}
        {result !== null && <FinalCalculatorRenderer result={{
            primaryResult: { id: 'value', label: tool.resultLabel, value: String(result), unit: tool.outputUnit },
            methodology: definition.formulas[0].description,
            sources: definition.sources,
        }} />}
        <CalculatorAccountActions calculatorSlug={definition.slug} calculatorVersion={definition.version} input={captured?.input??{}} output={captured?.output??null}/>
    </section>;
}
