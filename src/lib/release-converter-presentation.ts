/** Presentation-only convention labels and shortest round-trip binary64 headline. */
export function releaseConverterUnitLabel(catalogId:number,code:string){
 const labels:Record<number,Record<string,string>>={430:{cal:'cal (thermochemical)',kcal:'kcal (thermochemical)'},431:{hp_mech:'hp (mechanical)'},438:{lbf:'lbf (conventional)'}};
 return labels[catalogId]?.[code]??code;
}
export function releaseConverterHeadline(catalogId:number,value:number){
 return [430,431,438].includes(catalogId)?(Object.is(value,-0)?'-0':String(value)):value;
}
