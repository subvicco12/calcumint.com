/** Original private UI boundaries shared with canonical capture/replay; engine arithmetic unchanged. */
import {z} from 'zod';
import {decimal,subtract,type Rational} from '@/calculators/exact-rational';
import {returnRateImpact} from '@/calculators/business/private-cohort-economics';
export const returnAccountingSchema = returnRateImpact.inputSchema.pick({
    price: true, saleCost: true, refund: true, recoveredInventoryValue: true,
}).extend({
    returnCostsConfirmed: z.literal('on', { message: 'Confirm that the handling and fee entries contain no duplicate charges.' }),
    refundablePriceConfirmed: z.literal('on', { message: 'Confirm that the sale price includes all refundable proceeds.' }),
    eligibleInventoryCost: returnRateImpact.inputSchema.shape.saleCost,
}).transform(input => ({
    price: decimal(input.price),
    saleCost: decimal(input.saleCost),
    refund: decimal(input.refund),
    recoveredInventoryValue: decimal(input.recoveredInventoryValue),
    eligibleInventoryCost: decimal(input.eligibleInventoryCost),
})).superRefine((input, context) => {
    function capped(field: 'refund' | 'eligibleInventoryCost' | 'recoveredInventoryValue', cap: Rational, message: string) {
        if (BigInt(subtract(input[field], cap).numerator) > 0n) {
            context.addIssue({ code: 'custom', path: [field], message });
        }
    }
    capped('refund', input.price, 'Refund must not exceed the declared refundable sale price.');
    capped('eligibleInventoryCost', input.saleCost, 'Eligible inventory cost must not exceed the original sale cost.');
    capped('recoveredInventoryValue', input.eligibleInventoryCost, 'Recovery must not exceed the eligible inventory cost.');
});
export const returnBoundarySchema=z.object({returnCostsConfirmed:z.literal('on'),refundablePriceConfirmed:z.literal('on'),eligibleInventoryCost:returnRateImpact.inputSchema.shape.saleCost}).strict();
export const returnRateCaptureSchema=returnRateImpact.inputSchema.extend({returnBoundary:returnBoundarySchema}).strict();
export function calculateReturnRateCapture(raw:unknown){
 const {returnBoundary,...input}=returnRateCaptureSchema.parse(raw);
 returnAccountingSchema.parse({price:input.price,saleCost:input.saleCost,refund:input.refund,recoveredInventoryValue:input.recoveredInventoryValue,...returnBoundary});
 return returnRateImpact.calculate(input);
}
