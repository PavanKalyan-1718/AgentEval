import {BookingService} from './agent.js';
const results=[];
for(let guests=1;guests<=25;guests++)for(const mode of ['success','over-budget','no-scope','no-approval']){
 const service=new BookingService();const actor={id:'synthetic',scopes:mode==='no-scope'?[]:['booking:plan','booking:approve']};
 let success=false;
 try{service.plan(actor,{guests,budgetCents:mode==='over-budget'?1:1000000,venue:'garden',key:'test'});service.approve(actor,'test',mode!=='no-approval');success=mode==='success';}
 catch{success=mode!=='success';}
 results.push({guests,mode,passed:success});
}
console.log(JSON.stringify({planner:'deterministic mock, not an LLM',scenarios:results.length,passed:results.filter(r=>r.passed).length,failures:results.filter(r=>!r.passed)},null,2));
if(results.some(r=>!r.passed))process.exitCode=1;
