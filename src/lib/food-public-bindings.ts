import{bakersPercentageCalculator,doughHydrationCalculator}from'@/calculators/food/catalog-batch-1';
import{nutritionScalingCalculator,recipeScalingCalculator,servingSizeCalculator,coffeeRatioCalculator,waterToRiceRatioCalculator}from'@/calculators/food/catalog-batch-2';
import{cakePanConversionCalculator}from'@/calculators/food/catalog-batch-3';
import type{CalculatorDefinition}from'@/calculators/types';
export const foodPublicBindings=[{masterId:496,engine:recipeScalingCalculator},{masterId:497,engine:servingSizeCalculator},{masterId:499,engine:bakersPercentageCalculator},{masterId:500,engine:doughHydrationCalculator},{masterId:501,engine:cakePanConversionCalculator},{masterId:503,engine:nutritionScalingCalculator},{masterId:504,engine:coffeeRatioCalculator},{masterId:505,engine:waterToRiceRatioCalculator}].map(({masterId,engine})=>({masterId,slug:engine.slug,category:engine.category,historicalSlug:engine.slug,definition:engine as CalculatorDefinition<unknown,unknown>}));
