import{draftMaster232Calculator}from'@/calculators/core/draft-master-232';
import{draftMaster233Calculator}from'@/calculators/core/draft-master-233';
import{basicDraftCalculator}from'@/calculators/core/draft-master-205';
import{scientificDraftCalculator}from'@/calculators/core/draft-master-206';
import type{CalculatorDefinition}from'@/calculators/types';
export const retainedMathPublic=[
 {masterId:232,definition:draftMaster232Calculator,scope:'Exact signed integers: up to 4096 digits per operand and 8192 output digits. Division truncates toward zero; remainder follows the dividend sign. gcd(0,0)=0. No decimal or scientific notation operands.'},
 {masterId:233,definition:draftMaster233Calculator,scope:'Seeded deterministic PCG-XSH-RR64/32 sampling with replacement, inclusive integer bounds. Noncryptographic simulation/education only: never use for passwords, security tokens or unpredictable draws. Seed, stream, range and count determine exact replay; singleton ranges still consume state.'},
 {masterId:205,definition:basicDraftCalculator,scope:'Two supplied plain decimal operands; no expression parsing. Exact rational intermediates followed by one 34-significant-digit half-even rounding. Up to 100 significant/fractional input digits under the original v1 policy.'},
 {masterId:206,definition:scientificDraftCalculator,scope:'Bounded real scientific arithmetic: 34significant input digits, local 50-digit calculation context, final 34-significant-digit half-even rounding. Absolute x≤1000000; exp absolute x≤1000; power absolute exponent≤1000. Principal inverse angles; select degrees or radians for angle operations. No complex values or universal correct-rounding claim. Original pole, exponent and serialization refusals retained.'},
].map(({masterId,definition,scope})=>({masterId,definition:definition as unknown as CalculatorDefinition<Record<string,unknown>,Record<string,unknown>>,scope}));
