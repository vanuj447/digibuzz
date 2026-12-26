import test from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../src/app/api/enquiries/route';
import { enquirySchema,enquiryServices,budgets,timelines,objectives } from '../src/lib/enquiry';
const lead={name:'Test Person',business:'Test Brand',phone:'+919999999999',email:'test@example.com',websiteUrl:'https://example.com',instagram:'@test',location:'Karnal',industry:'Retail',offering:'Clothing',businessAge:'1–3 years',audience:'Local shoppers',services:[enquiryServices[0],enquiryServices[3]],objective:objectives[0],runningAds:'No',marketingTeam:'Neither',challenges:'Finding new customers',budget:budgets[0],timeline:timelines[0],details:'',consent:true,companyFax:'',requestId:'12b0d97f-98c5-4e70-9b17-74d3e49aa987'};
const req=(data:unknown=lead,origin='https://digibuzzmarketing.in')=>new Request(origin+'/api/enquiries',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(data)});
test('enquiry validates all questionnaire fields and multiple services',()=>{assert.equal(enquirySchema.safeParse(lead).success,true);for(const changes of [{services:[]},{services:['fake']},{consent:false},{websiteUrl:'javascript:alert(1)'},{email:'bad'},{budget:'unknown'}])assert.equal(enquirySchema.safeParse({...lead,...changes}).success,false);});
test('Website Development can be requested on its own or with all services',()=>{
 for(const services of [['Website Development'],[...enquiryServices]]){
  assert.deepEqual(enquirySchema.parse({...lead,services}).services,services);
 }
});
test('enquiry rejects cross-origin and honeypot requests',async()=>{assert.equal((await POST(req(lead,'https://evil.example'))).status,403);assert.equal((await POST(req({...lead,companyFax:'spam'}))).status,400);});
test('enquiry does not claim success when Sheets is not configured',async()=>{delete process.env.GOOGLE_SHEETS_WEB_APP_URL;delete process.env.GOOGLE_SHEETS_SHARED_SECRET;assert.equal((await POST(req())).status,503);});
test('enquiry requires a matching Sheets acknowledgement, not only HTTP 200',async()=>{const original=global.fetch;process.env.GOOGLE_SHEETS_WEB_APP_URL='https://script.google.com/macros/s/test/exec';process.env.GOOGLE_SHEETS_SHARED_SECRET='test-secret';try{global.fetch=async()=>Response.json({ok:false});assert.equal((await POST(req())).status,502);global.fetch=async()=>Response.json({ok:true,requestId:'different'});assert.equal((await POST(req())).status,502);global.fetch=async(_url,init)=>{const payload=JSON.parse(String(init?.body));assert.equal(payload.token,'test-secret');assert.deepEqual(payload.enquiry.services,lead.services);assert.equal('companyFax' in payload.enquiry,false);return Response.json({ok:true,requestId:lead.requestId});};assert.equal((await POST(req())).status,200);}finally{global.fetch=original;delete process.env.GOOGLE_SHEETS_WEB_APP_URL;delete process.env.GOOGLE_SHEETS_SHARED_SECRET;}});
test('website is optional and accepts protocol-free domains',()=>{
 for(const websiteUrl of ['', '   ', 'example.com','www.example.com','http://example.com','https://www.example.com/path'])assert.equal(enquirySchema.safeParse({...lead,websiteUrl}).success,true,websiteUrl);
 assert.equal(enquirySchema.parse({...lead,websiteUrl:'www.example.com'}).websiteUrl,'https://www.example.com');
 for(const websiteUrl of ['javascript:alert(1)','not a website','ftp://example.com'])assert.equal(enquirySchema.safeParse({...lead,websiteUrl}).success,false,websiteUrl);
});
