export const COUNTS=[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21];
export const MODES=["recall","blank","type","order","address","fade","initials","match","exam"];
export const blankRecord=()=>({attempts:0,correct:0,wrong:0,level:0,due:0,seen:false});
export const emptyState=()=>({version:1,records:{},xp:0,days:[],last:null,history:[],totalMs:0,answerMs:0,timedAnswers:0,activityCount:0,daily:{}});
const int=(v,max=1e9)=>Number.isFinite(v)?Math.min(max,Math.max(0,Math.round(v))):0;
export function validVerse(id){if(typeof id!=="string"||!/^([1-9]|1[0-9]|2[0-2]):([1-9]|[12][0-9])$/.test(id))return false;const [ch,n]=id.split(":").map(Number);return n<=COUNTS[ch-1]}
const dateOk=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T00:00:00Z"));
export function cleanState(s){const a=emptyState();if(!s||typeof s!=="object"||s.version!==1)return a;
 for(const [id,r] of Object.entries(s.records||{})){if(!validVerse(id)||!r||typeof r!=="object")continue;const attempts=int(r.attempts,100000),correct=Math.min(attempts,int(r.correct,100000));a.records[id]={attempts,correct,wrong:Math.min(attempts-correct,int(r.wrong,100000)),level:int(r.level,5),due:int(r.due,Date.now()+366*86400000),seen:!!r.seen||attempts>0}}
 a.xp=int(s.xp,10000000);a.days=[...new Set((Array.isArray(s.days)?s.days:[]).filter(dateOk))].sort().slice(-4000);if(validVerse(s.last?.id)){a.last={id:s.last.id,chapter:Number(s.last.id.split(":")[0]),scene:int(s.last.scene,145)||1}}
 a.totalMs=int(s.totalMs,1000000000000);a.answerMs=Math.min(a.totalMs,int(s.answerMs,1000000000000));a.timedAnswers=int(s.timedAnswers,10000000);a.activityCount=int(s.activityCount,100000000);
 for(const d of a.days){const r=s.daily?.[d];if(r&&typeof r==="object")a.daily[d]={ms:int(r.ms,86400000),attempts:int(r.attempts,100000),correct:int(r.correct,100000)}}
 a.history=(Array.isArray(s.history)?s.history:[]).filter(h=>h&&validVerse(h.verse)&&["seen","answer"].includes(h.kind)&&typeof h.at==="number"&&dateOk(h.day)).slice(-500).map(h=>({id:String(h.id||"").slice(0,80),kind:h.kind,verse:h.verse,mode:MODES.includes(h.mode)?h.mode:"read",correct:h.kind==="answer"?!!h.correct:null,ms:int(h.ms,900000),at:int(h.at,Date.now()+86400000),day:h.day}));
 return a}
export function cleanEvent(e,now=Date.now()){if(!e||typeof e!=="object"||typeof e.id!=="string"||!/^[a-zA-Z0-9-]{12,80}$/.test(e.id)||!["seen","answer","replace","reset"].includes(e.kind))return null;
 const at=Math.min(now+60000,Math.max(now-365*86400000,int(e.at,now+60000)||now));const utc=new Date(at).toISOString().slice(0,10);const day=dateOk(e.day)&&Math.abs(Date.parse(e.day+"T00:00:00Z")-Date.parse(utc+"T00:00:00Z"))<=86400000?e.day:utc;
 const result={id:e.id,kind:e.kind,at,day};
 if(e.kind==="replace"){if(!e.state||e.state.version!==1)return null;return {...result,state:cleanState(e.state)}}
 if(e.kind==="reset")return result;
 if(!validVerse(e.verse))return null;
 Object.assign(result,{verse:e.verse,scene:int(e.scene,145)||1,ms:int(e.ms,900000)});
 if(e.kind==="answer"){if(typeof e.correct!=="boolean"||!MODES.includes(e.mode))return null;Object.assign(result,{correct:e.correct,mode:e.mode})}else Object.assign(result,{correct:null,mode:"read"});
 return result}
export function applyEvent(s,e){if(e.kind==="replace")return cleanState(e.state);if(e.kind==="reset")return emptyState();
 const r={...blankRecord(),...s.records[e.verse],seen:true};
 if(e.kind==="answer"){r.attempts++;if(e.correct){r.correct++;if(["recall","type","exam"].includes(e.mode))r.level=Math.min(5,r.level+1);r.due=e.at+[1,1,3,7,14,30][r.level]*86400000;s.xp+=e.mode==="recall"?5:10}else{r.wrong++;r.level=Math.max(0,r.level-1);r.due=e.at;s.xp+=2}
 if(e.ms>0){s.answerMs+=e.ms;s.timedAnswers++}}
 s.records[e.verse]=r;s.last={chapter:Number(e.verse.split(":")[0]),id:e.verse,scene:e.scene};if(!s.days.includes(e.day))s.days.push(e.day);s.totalMs+=e.ms;s.activityCount++;
 const d=s.daily[e.day]||(s.daily[e.day]={ms:0,attempts:0,correct:0});d.ms+=e.ms;if(e.kind==="answer"){d.attempts++;if(e.correct)d.correct++}
 s.history.push({id:e.id,kind:e.kind,verse:e.verse,mode:e.mode,correct:e.correct,ms:e.ms,at:e.at,day:e.day});if(s.history.length>500)s.history.shift();return s}
