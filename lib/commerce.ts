export type CartLine={id:string;quantity:number};
export const MAX_QUANTITY=10;
export function updateQuantity(lines:CartLine[],id:string,quantity:number):CartLine[]{
  const q=Number.isFinite(quantity)?Math.min(MAX_QUANTITY,Math.max(0,Math.floor(quantity))):0;
  return q===0?lines.filter(x=>x.id!==id):lines.some(x=>x.id===id)?lines.map(x=>x.id===id?{...x,quantity:q}:x):[...lines,{id,quantity:q}];
}
export function calculateTotals(lines:CartLine[],catalog:readonly {id:string;price:number}[]){
  const subtotal=lines.reduce((sum,line)=>sum+(catalog.find(p=>p.id===line.id)?.price??0)*line.quantity,0);
  const shipping=subtotal===0||subtotal>=5000?0:250;
  return {subtotal,shipping,total:subtotal+shipping};
}
export function validateLines(input:unknown,catalog:readonly {id:string}[]):CartLine[]|null{
  if(!Array.isArray(input)||input.length<1||input.length>catalog.length)return null;
  const ids=new Set<string>(); const lines:CartLine[]=[];
  for(const x of input){
    if(!x||typeof x.id!=="string"||ids.has(x.id)||!catalog.some(p=>p.id===x.id)||!Number.isInteger(x.quantity)||x.quantity<1||x.quantity>MAX_QUANTITY)return null;
    ids.add(x.id);lines.push({id:x.id,quantity:x.quantity});
  }
  return lines;
}
