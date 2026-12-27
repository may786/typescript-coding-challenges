export function groupBy<T,K extends PropertyKey>(items:T[], key:(item:T)=>K):Map<K,T[]> {
 const groups=new Map<K,T[]>(); for(const item of items){const k=key(item);groups.set(k,[...(groups.get(k)??[]),item]);}return groups;
}
export function mergeRanges(ranges:[number,number][]):[number,number][] {
 const sorted=ranges.map(([a,b]):[number,number]=>{if(a>b)throw Error('Invalid range');return [a,b]}).sort((a,b)=>a[0]-b[0]);
 const out:[number,number][]=[];for(const [a,b] of sorted){const last=out.at(-1);if(last&&a<=last[1])last[1]=Math.max(b,last[1]);else out.push([a,b]);}return out;
}
export function uniqueBy<T,K>(items:T[], key:(x:T)=>K):T[]{const seen=new Set<K>();return items.filter(x=>{const k=key(x);if(seen.has(k))return false;seen.add(k);return true;});}
export function frequency(text:string):Map<string,number>{const result=new Map<string,number>();for(const w of text.toLowerCase().match(/[a-z0-9]+/g)??[])result.set(w,(result.get(w)??0)+1);return result;}
export function binarySearch(a:number[], target:number):number {let l=0,h=a.length-1;while(l<=h){let m=Math.floor((l+h)/2);if(a[m]===target)return m;if(a[m]<target)l=m+1;else h=m-1;}return -1;}
export function paginate<T>(items:T[],page:number,size:number):T[]{if(!Number.isInteger(page)||!Number.isInteger(size)||page<1||size<1)throw Error('Invalid pagination');return items.slice((page-1)*size,page*size);}
export function debounce<T extends unknown[]>(fn:(...args:T)=>void,ms:number){let timer:ReturnType<typeof setTimeout>|undefined;return (...args:T)=>{clearTimeout(timer);timer=setTimeout(()=>fn(...args),ms)};}
export function totalByCurrency(rows:{currency:string,cents:number}[]):Map<string,number>{const result=new Map<string,number>();for(const row of rows){if(!Number.isSafeInteger(row.cents))throw Error('Integer cents required');result.set(row.currency,(result.get(row.currency)??0)+row.cents)}return result;}
