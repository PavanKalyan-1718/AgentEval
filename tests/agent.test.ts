import {test} from 'node:test';import assert from 'node:assert/strict';import {BookingService} from '../src/agent.js';
const actor={id:'a',scopes:['booking:plan','booking:approve']};const request={guests:12,budgetCents:240000,venue:'garden',key:'one'};
test('money is deterministic and booking is idempotent',()=>{const s=new BookingService();assert.equal(s.plan(actor,request).totalCents,150000);assert.deepEqual(s.approve(actor,'one',true),s.approve(actor,'one',true));assert.equal(s.audit.filter(x=>x.action==='mock-confirm').length,1);});
test('approval and actor boundaries',()=>{const s=new BookingService();s.plan(actor,request);assert.throws(()=>s.approve(actor,'one',false));assert.throws(()=>s.approve({...actor,id:'other'},'one',true));});
test('changed request cannot reuse key',()=>{const s=new BookingService();s.plan(actor,request);assert.throws(()=>s.plan(actor,{...request,guests:10}));});
