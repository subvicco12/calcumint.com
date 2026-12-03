import{businessDaysCalculator,timeDurationCalculator,hoursCalculator,timeCardCalculator}from'@/calculators/date-time/catalog-batch-2';
import{timeZoneCalculator,countdownCalculator}from'@/calculators/date-time/catalog-batch-4';
import type{CalculatorDefinition}from'@/calculators/types';
export type ClockField={key:string;label:string;kind:'text'|'integer'|'boolean'|'dates'};
const text=(key:string,label:string):ClockField=>({key,label,kind:'text'});const integer=(key:string,label:string):ClockField=>({key,label,kind:'integer'});
const interval:ClockField[]=[text('startTime','Start time (HH:MM)'),text('endTime','End time (HH:MM)'),{key:'overnight',label:'Allow overnight when end precedes start',kind:'boolean'}];
const shift=[...interval,integer('breakMinutes','Break (whole minutes)')];
const profile=(masterId:number,definition:unknown,fields:ClockField[],primaryKey:string,label:string,unit:string,scope:string)=>({masterId,definition:definition as CalculatorDefinition<Record<string,unknown>,Record<string,unknown>>,fields,primaryKey,label,unit,scope});
export const clockPublicProfiles=[
 profile(447,businessDaysCalculator,[text('startDate','Start date (YYYY-MM-DD)'),text('endDate','End date (YYYY-MM-DD)'),{key:'holidays',label:'Supplied holidays (one YYYY-MM-DD per line; optional)',kind:'dates'}],'businessDays','Business days','days','Monday–Friday only. Start inclusive, end exclusive; excludes only supplied holidays, not a jurisdiction calendar or legal deadline.'),
 profile(448,timeDurationCalculator,interval,'totalMinutes','Elapsed clock duration','minutes','Explicit HH:MM clock interval only. Overnight is opt-in; equal times give zero, not24hours. No timezone or daylight-saving inference.'),
 profile(449,hoursCalculator,shift,'totalMinutes','Net clock duration','minutes','Subtract supplied whole-minute break from explicit interval. No payroll rounding, overtime or employment-law rules.'),
 profile(450,timeCardCalculator,shift,'totalMinutes','Total net shift time','minutes','Sum1–31explicit shifts and breaks. No payroll rounding, overtime, timezone or employment-law assumptions.'),
 profile(453,timeZoneCalculator,[text('localDateTime','Source local timestamp (YYYY-MM-DDTHH:MM)'),integer('sourceOffsetMinutes','Source UTC offset (whole minutes)'),integer('targetOffsetMinutes','Target UTC offset (whole minutes)')],'localDateTime','Target local timestamp','','Explicit fixed offsets only,−840to840minutes. Does not infer IANA zones, daylight-saving changes or historical timezone rules.'),
 profile(454,countdownCalculator,[text('referenceInstant','Reference UTC instant (YYYY-MM-DDTHH:MM:SSZ)'),text('targetInstant','Target UTC instant (YYYY-MM-DDTHH:MM:SSZ)')],'totalSeconds','Time between supplied instants','seconds','Uses your explicit UTC reference and target, never the device clock. Target must not precede reference; no leap-second or legal-deadline inference.'),
];
