// Calendar-only arithmetic: UTC avoids daylight-saving and timezone shifts.
export const DAY=86400000;
export const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const stamp=d=>Date.parse(`${d}T12:00:00Z`);
export const addDays=(d,n)=>new Date(stamp(d)+n*DAY).toISOString().slice(0,10);
export const daysBetween=(a,b)=>Math.round((stamp(b)-stamp(a))/DAY);
export const formatDay=(d,short=false)=>new Intl.DateTimeFormat('de-DE',{day:'numeric',month:short?'short':'long',...(short?{}:{year:'numeric'}),timeZone:'UTC'}).format(new Date(stamp(d)));
export const emptyEntry=day=>({day,bleeding:'none',period_start:false,pain:0,mood:'',energy:'',symptoms:[],note:'',revision:0});
export const starts=entries=>[...new Set(entries.filter(e=>e.period_start===true).map(e=>e.day))].sort();
export function forecast(entries,asOf=today()){
 const s=starts(entries).filter(d=>d<=asOf),lengths=s.slice(1).map((d,i)=>daysBetween(s[i],d)).slice(-6);
 if(lengths.length<2)return {ready:false,starts:s.length,needed:Math.max(0,3-s.length),lengths};
 const sorted=[...lengths].sort((a,b)=>a-b),mid=Math.floor(sorted.length/2),median=Math.round(sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2);
 const low=Math.max(1,Math.min(...lengths,median-3)),high=Math.max(...lengths,median+3),last=s.at(-1);
 return {ready:true,last,lengths,median,from:addDays(last,low),to:addDays(last,high),expected:addDays(last,median),cycleDay:daysBetween(last,asOf)+1,past:addDays(last,high)<asOf};
}
export function visibleEntries(entries,p){
 return entries.filter(e=>(p.periods&&(e.bleeding!=='none'||e.period_start))||(p.wellbeing&&(e.pain>0||e.mood||e.energy||e.symptoms?.length))||(p.notes&&e.note)).map(e=>({day:e.day,bleeding:p.periods?e.bleeding:null,period_start:p.periods?e.period_start:null,pain:p.wellbeing?e.pain:null,mood:p.wellbeing?e.mood:null,energy:p.wellbeing?e.energy:null,symptoms:p.wellbeing?e.symptoms:null,note:p.notes?e.note:null}));
}
export function demoData(){
 const t=today(),entries=[];
 for(const ago of [85,57,28])for(let n=0;n<4;n++)entries.push({...emptyEntry(addDays(t,-ago+n)),bleeding:n<2?'medium':'light',period_start:n===0,pain:n===0?3:1,mood:'okay',energy:'medium',symptoms:n===0?['cramps']:[],note:n===0?'Heute hilft mir eine ruhige Pause.':'',revision:1});
 entries.sort((a,b)=>b.day.localeCompare(a.day));
 return {profile:{id:'demo-daughter',name:'Tochter',role:'daughter',label:'Tochter'},parents:[{id:'demo-mama',name:'Mama',label:'Mama'},{id:'demo-papa',name:'Papa',label:'Papa'}],entries,shares:[],shared:[]};
}
