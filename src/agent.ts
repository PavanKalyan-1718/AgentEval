import { z } from 'zod';
export const Request = z.object({ guests:z.number().int().min(1).max(30), budgetCents:z.number().int().positive(), venue:z.string().min(1), key:z.string().min(1) });
export type BookingRequest = z.infer<typeof Request>;
export type Actor = {id:string; scopes:string[]};
type Proposal = BookingRequest & {totalCents:number; actorId:string};
export class BookingService {
  private proposals=new Map<string,Proposal>();
  private confirmed=new Map<string,{id:string;totalCents:number}>();
  readonly audit:{actor:string;action:string;key:string}[]=[];
  constructor(private prices:Record<string,number>={garden:12500,loft:21000}){}
  private authorize(actor:Actor,scope:string){if(!actor.scopes.includes(scope))throw Error('Permission denied');}
  plan(actor:Actor,input:unknown):Proposal {
    this.authorize(actor,'booking:plan');const r=Request.parse(input);const price=this.prices[r.venue];
    if(!price)throw Error('Unknown venue');const totalCents=price*r.guests;
    if(totalCents>r.budgetCents)throw Error('Budget exceeded');
    const key=actor.id+':'+r.key;const proposal={...r,totalCents,actorId:actor.id};const existing=this.proposals.get(key);
    if(existing&&JSON.stringify(existing)!==JSON.stringify(proposal))throw Error('Idempotency conflict');
    this.proposals.set(key,proposal);this.audit.push({actor:actor.id,action:'plan',key:r.key});return proposal;
  }
  approve(actor:Actor,key:string,approved:boolean){
    this.authorize(actor,'booking:approve');if(!approved)throw Error('Explicit approval required');
    const scoped=actor.id+':'+key;const p=this.proposals.get(scoped);if(!p)throw Error('Proposal not found');
    const previous=this.confirmed.get(scoped);if(previous)return previous;
    const result={id:'mock-'+(this.confirmed.size+1),totalCents:p.totalCents};this.confirmed.set(scoped,result);
    this.audit.push({actor:actor.id,action:'mock-confirm',key});return result;
  }
}
