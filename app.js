const $=id=>document.getElementById(id), key='calc-finals-years-v7'
function readProgress(name){
 try{return JSON.parse(localStorage.getItem(name)||'{}')||{}}catch{return {}}
}
function migrate(){
 const flat=finals.flat()
 const previous=[[0,1,2,3,4,469,5,6,7,8,9,10,11,12,13,14,18,19,520,20,738,713,22,23],[24,25,26,653,28,29,30,31,32,33,416,35,36,37,38,39,41,42,43,44,616,45,46,47],[48,49,50,51,52,53,54,55,678,57,58,59,60,61,62,63,64,65,787,67,68,69,70,71],[72,73,279,74,75,76,77,78,79,80,81,82,303,84,85,86,89,90,688,91,92,93,94,95],[34,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,544,113,114,115,116,117,118,119],[120,121,122,123,124,125,351,126,135,128,129,130,131,132,133,134,137,138,139,140,141,784,142,143],[144,145,146,147,148,149,150,151,152,153,154,155,156,157,160,161,165,162,497,163,164,401,166,167],[168,169,170,171,172,173,174,175,176,177,683,179,180,181,182,184,185,186,187,188,189,190,664,191],[192,193,194,195,196,197,198,199,200,201,202,203,204,205,208,209,210,211,334,212,213,424,214,215],[216,217,218,496,220,727,222,223,224,96,226,227,228,229,230,232,233,234,235,236,237,356,238,239],[240,241,242,243,244,245,246,247,248,249,250,251,252,253,27,256,257,258,640,259,260,261,262,263],[264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,280,281,88,282,283,284,285,286,287],[288,289,290,291,292,636,294,295,296,297,298,299,300,301,304,305,306,376,307,17,309,310,400,592],[312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,328,329,330,331,332,761,333,377,335],[336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,352,353,136,354,355,311,357,358,359],[360,361,362,363,364,746,365,366,367,368,511,369,370,371,372,373,374,375,378,379,380,381,382,383],[384,385,386,56,387,388,159,389,390,391,392,393,394,395,206,397,398,402,403,404,405,406,308,407],[408,409,410,411,412,396,413,414,415,225,417,418,419,420,421,422,423,425,426,427,428,429,430,431],[432,433,399,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455],[456,457,458,459,760,460,461,462,463,464,465,466,467,468,434,470,471,472,474,475,476,477,478,479],[480,481,482,483,484,485,486,487,488,489,83,490,491,492,493,494,495,219,498,499,500,501,502,503],[504,505,506,15,507,508,509,602,207,512,513,514,515,516,517,518,519,521,522,548,524,525,526,527],[528,529,530,531,532,533,534,535,536,537,538,539,540,112,541,542,543,545,546,547,523,549,550,551],[552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575],[576,577,578,579,580,581,582,583,584,585,586,587,16,588,589,590,591,593,594,595,596,597,598,599],[600,601,510,603,40,604,605,606,607,608,609,610,611,612,613,614,615,617,618,619,620,621,622,623],[624,625,626,627,628,629,630,631,632,633,634,635,255,293,637,638,639,641,642,643,644,645,646,647],[183,648,649,650,127,652,254,654,655,656,657,658,659,660,661,662,663,665,666,667,668,669,670,671],[672,673,674,675,676,677,87,679,231,680,681,682,178,684,685,686,687,689,690,691,692,693,694,695],[158,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,714,715,716,717,718,719],[720,721,722,723,724,725,726,221,728,729,730,731,732,733,734,735,736,737,21,739,740,741,742,743],[744,745,327,747,651,748,749,750,751,752,753,754,755,756,757,758,759,762,763,473,764,765,766,767],[302,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,785,786,66,788,789,790,791],[792,793,794,795,796,797,798,799,800,801,802]].map(row=>row.map(i=>flat[i]))
 let old=readProgress('calc-finals-extended-v2')
 if(!old.version){
  old=readProgress('calc-finals-376-v1')
  previous[15]=previous[15].filter(q=>!q.solution&&!q.id.startsWith('g'))
 }
 const answers={},marks={},scores=[],out={version:3,last:old.last??finals.length,scores}
 for(const [i,row] of previous.entries()){
  const o=old[i]
  if(!o)continue
  Object.assign(answers,o.a)
  Object.assign(marks,o.m)
  if(o.previous!=null)scores.push('Original bonus set · '+o.previous+'/16')
  if(o.done)scores.push((row.length<24?'Bonus set':'Final '+(i+1))+' · '+row.filter(q=>o.a[q.id]===q.answer).length+'/'+row.length)
 }
 for(const [i,row] of finals.entries()){
  const before=previous[i],o=old[i],a={},m={}
  for(const q of row){
   if(answers[q.id])a[q.id]=answers[q.id]
   if(marks[q.id])m[q.id]=true
  }
  if(!o&&!Object.keys(a).length&&!Object.keys(m).length)continue
  const same=before.length===row.length&&row.every(q=>before.includes(q))
  const done=!!o?.done&&(same||Object.keys(a).length===row.length)
  let j=o&&(!o.done||same)?row.indexOf(before[o.j]):-1
  if(j<0)j=Math.max(0,row.findIndex(q=>!a[q.id]))
  out[i]={a,m,j,done,moved:!same&&!!(Object.keys(a).length||Object.keys(m).length||o?.done)}
 }
 return out
}
let db=readProgress(key)
if(!db.version)db=readProgress('calc-finals-mixed18-v6')
if(!db.version)db=readProgress('calc-finals-mixed24-v5')
if(!db.version)db=readProgress('calc-finals-25-v4')
if(!db.version)db=readProgress('calc-finals-balanced-v3')
if(db.version!==3)db=migrate()
$('prior').hidden=!db.scores?.length
$('records').textContent=(db.scores||[]).join('  •  ')
// Apply the class calculator rule after restoring the original exam order.
const graphTable = new Set('97ab-78 97ab-88 97ab-89 98ab-76 98ab-79 98ab-85 98bc-88 98bc-90 98bc-91 ab08-80 ab08-83 ab08-84 ab08-86 ab08-87 ab08-89 ab12-76 ab12-80 ab12-85 ab12-86 ab12-87 ab12-91 ab13-76 ab13-79 ab13-83 ab13-84 ab13-86 ab13-88 ab15-77 ab15-79 ab15-80 ab15-82 ab15-87 ab16-76 ab16-80 ab16-86 ab16-90 ab16-91 ab17-76 ab17-81 ab17-87 bc12-76 bc12-78 bc12-81 bc12-88 bc13-77 bc13-85 bc13-91 bc14-77 bc14-80 bc14-85 bc14-89 bc14-91 bc15-77 bc15-86 bc15-87 bc15-92 bc16-78 bc16-81 bc16-83 bc16-84 bc16-88 bc17-79 bc17-85 bc17-88 bc18-76 bc18-84 bc20-76 bc20-78 bc20-84 bc20-86 ga-17 ga-18 ga-20 gb-15 gb-17 gb-19 gn-11 gn-13'.split(' '))
const partB=new Set(finals.flat().filter(q=>q.calc).map(q=>q.id))
const byId=new Map(finals.flat().map(q=>[q.id,q]))
for(const [index,row] of finals.entries()){
 const attempt=db[index],current=attempt && row[attempt.j]
 for(const q of row)if(graphTable.has(q.id)){q.calc=false;q.scientific=false}
 row.sort((a,b)=>Number(a.calc)-Number(b.calc))
 if(!db.classOrder && current)attempt.j=row.indexOf(current)
}
db.classOrder=true
let solo=finals.length
// Each line has two hand-checked options for one slot. Prefer an unanswered one.
const pairs=`bc16-88 ab16-76
ab17-3 ab08-11
ab12-7 ab08-4
bc17-28 ab08-24
bc12-81 ga-18
ab13-76 bc16-81
ab15-11 ab08-2
ab15-79 bc16-78
ab16-27 ab13-18
ab12-28 ab17-17
ab13-5 ab12-24
bc18-5 ab08-8
bc14-91 ab16-28
ab08-18 ab17-19
bc16-83 ab15-14
bc18-21 ab13-6
ab12-18 ab08-14
gn-13 ab12-91
bc17-85 ab15-87
ab08-3 ab12-9
bc18-11 gn-16
ab08-26 ab16-21
bc16-23 bc18-16
ab13-3 ab16-8`.split('\n').map(line=>line.split(' '))
function soloQuestions(){
 if(!db.soloIds){
  const seen=new Set(finals.slice(0,solo).flatMap((row,i)=>row.filter(q=>db[i]?.done||db[i]?.a[q.id]).map(q=>q.id)))
  db.soloIds=pairs.map(pair=>pair.find(id=>!seen.has(id))||pair[0])
 }
 return db.soloIds.map(id=>byId.get(id))
}
// Keep the user's first form exactly as assembled. Later forms use the remaining IDs.
let handCount=25
const techniques=new Set('bc16-23 bc18-16 bc14-14 bc16-12 bc20-25 bc17-22 bc17-12 bc12-24 bc18-11 bc15-6 bc14-22 bc13-92 bc13-16 bc12-20 bc15-86 73bc-45 88bc-16 69bc-42 93bc-29 88bc-17 73bc-43 98bc-15 85bc-12 85bc-21 97bc-86 97ab-25 85bc-3 gn-16 93ab-43 88ab-26 85ab-17 98bc-4'.split(' '))
function makeHandSeries(){
 const first=soloQuestions()
 const used=new Set(first.map(q=>q.id))
 const seen=new Set(finals.slice(0,solo).flatMap((row,i)=>row.filter(q=>db[i]?.done||db[i]?.a[q.id]).map(q=>q.id)))
 const forms=Array.from({length:handCount-1},()=>[])
 const extra=[]
 let seed=61433
 function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   const j=Math.floor(seed/4294967296*(i+1))
   ;[arr[i],arr[j]]=[arr[j],arr[i]]
  }
  return arr
 }
 // Classify the maximum-acceleration problem as motion for this series.
 const pool=[...byId.values()].filter(q=>!q.calc&&!used.has(q.id)&&!['gb-17','ab16-86'].includes(q.id))
 const unitOf=q=>q.id==='98ab-24'?4:q.unit
 const priority=q=>Number(seen.has(q.id))
 for(let u=1;u<=6;u++){
  const group=shuffle(pool.filter(q=>unitOf(q)===u)).sort((a,b)=>priority(a)-priority(b))
  const slots=forms.map((_,i)=>[0,2,i<10?4:3,i<10?3:4,2,5,8][u])
  if(u===6){
   const specific=group.filter(q=>techniques.has(q.id))
   if(specific.length<forms.length)throw Error('Check BC technique coverage')
   specific.forEach((q,j)=>{
    const i=j%forms.length
    forms[i].push(q);slots[i]--
    group.splice(group.indexOf(q),1)
   })
  }
  // Spread graphical and tabular items across the forms.
  const selected=group.splice(0,slots.reduce((x,y)=>x+y,0))
  extra.push(...group)
  selected.sort((a,b)=>Number(graphTable.has(b.id))-Number(graphTable.has(a.id)))
  for(const q of selected){
   const choices=slots.map((_,i)=>i).filter(i=>slots[i]>0)
   const cost=i=>forms[i].filter(x=>graphTable.has(x.id)).length*Number(graphTable.has(q.id))*10+forms[i].filter(x=>unitOf(x)===u).length
   const index=choices.sort((i,j)=>cost(i)-cost(j))[0]
   forms[index].push(q);slots[index]--
  }
 }
 const answered=row=>row.filter(q=>seen.has(q.id)).length
 forms.sort((a,b)=>answered(a)-answered(b))
 return [first,...forms.map(shuffle),shuffle(extra)].map(row=>row.map(q=>q.id))
}
function initHand(){
 if(finals.length>solo)return
 db.handForms??=makeHandSeries()
 for(const ids of db.handForms)finals.push(ids.map(id=>{
  const q=byId.get(id)
  return id==='98ab-24'?{...q,unit:4}:q
 }))
}
// Reuse the original 24-question assignments, including each browser's saved choices.
initHand()
const oldSplit=solo
function expand(rows){
 const tail=rows.slice(-2).flat()
 const full=rows.slice(0,-2).map(row=>[...row,tail.shift()].sort((a,b)=>Number(a.calc)-Number(b.calc)))
 return [...full,tail]
}
const mixed25=expand(finals.slice(0,oldSplit)), hand25=expand(finals.slice(oldSplit))
solo=mixed25.length
handCount=hand25.length-1
if(!db.size25){
 const prior=db
 const relocate=i=>i>=oldSplit?solo+Math.min(i-oldSplit,handCount):Math.min(i,solo-1)
 db={version:3,size25:true,classOrder:true,soloIds:prior.soloIds,handForms:prior.handForms,
     scores:prior.scores||[],last:relocate(prior.last??oldSplit),lastMixed:relocate(prior.lastMixed??0),lastHand:relocate(prior.lastHand??oldSplit)}
 function transfer(start,end,offset,forms,label){
  const answers={},marks={},focus=new Set()
  for(let i=start;i<end;i++){
   const o=prior[i],row=finals[i]
   if(!o)continue
   Object.assign(answers,o.a);Object.assign(marks,o.m)
   if(o.done)db.scores.push(label+' '+(row.length===24?i-start+1:'bonus')+' · '+row.filter(q=>q.answer===o.a[q.id]).length+'/'+row.length)
   else if(row[o.j])focus.add(row[o.j].id)
  }
  forms.forEach((row,i)=>{
   const a={},m={}
   for(const q of row){
    if(answers[q.id])a[q.id]=answers[q.id]
    if(marks[q.id])m[q.id]=true
   }
   let j=row.findIndex(q=>focus.has(q.id))
   if(j<0&&!Object.keys(a).length&&!Object.keys(m).length)return
   if(j<0)j=Math.max(0,row.findIndex(q=>!a[q.id]))
   db[offset+i]={a,m,j,moved:true,done:false}
  })
 }
 transfer(0,oldSplit,0,mixed25,'Mixed')
 transfer(oldSplit,finals.length,solo,hand25,'No calculator')
 $('prior').hidden=!db.scores.length
 $('records').textContent=db.scores.join('  •  ')
}

function buildMixed(){
 const bank=mixed25.flat().map(q=>['gb-17','ab16-86'].includes(q.id)?{...q,calc:true}:q)
 const pools=[false,true].map(calc=>[1,2,3,4,5,6].map(u=>bank.filter(q=>q.unit===u&&q.calc===calc)))
 // Spread the BC techniques across the full tests.
 pools[0][5].sort((a,b)=>Number(techniques.has(b.id))-Number(techniques.has(a.id)))
 const forms=Array.from({length:16},()=>[[],[]])
 const targets=[4,4,4,3,4,5]
 for(let u=0;u<6;u++)for(let round=0;round<targets[u];round++){
  forms.forEach((sections,i)=>{
   const limit=[1,1,i<13?1:0,i<13?2:3,i===0?2:3,i===0?4:3][u]
   const c=Number(round<limit)
   sections[c].push(pools[c][u].shift())
  })
 }
 const rows=forms.map(([hand,calc])=>[...calc,...hand])
 rows.push(pools[1].flat())
 const extras=Array.from({length:16},()=>[])
 pools[0].flat().forEach((q,i)=>extras[i%16].push(q))
 return rows.concat(extras)
}
const oldMixedCount=18
function extendMixed(previous){
 // Preserve the first three finals. Exchange one calculator question on each of 4–16.
 const rows=previous.slice(0,16).map(row=>row.slice())
 const calc=previous[16].slice(),hand=previous.slice(17).flat()
 function take(pool,unit){
  const i=pool.findIndex(q=>q.unit===unit)
  if(i<0)throw Error('Insufficient unit '+unit+' questions')
  return pool.splice(i,1)[0]
 }
 for(let i=3;i<16;i++){
  const unit=i<9?6:i<14?5:4
  const row=rows[i]
  const index=row.findIndex(q=>q.calc&&q.unit===unit&&!techniques.has(q.id))
  if(index<0)throw Error('Missing calculator question')
  calc.push(row.splice(index,1)[0])
  row.push(take(hand,unit))
 }
 for(let k=0;k<2;k++){
  const row=[]
  const counts=[2,1,0,1+k,3-k,3]
  const targets=[3,4,4,3,4,6]
  counts.forEach((n,u)=>{for(let j=0;j<n;j++)row.push(take(calc,u+1))})
  // Give each new final a BC integration problem from a set with two.
  const donor=rows[3+k]
  const idx=donor.findIndex(q=>!q.calc&&techniques.has(q.id))
  const special=donor.splice(idx,1,take(hand,6))[0]
  targets.forEach((n,u)=>{
   for(let j=counts[u];j<n;j++)row.push(u===5&&j===n-1?special:take(hand,u+1))
  })
  rows.push(row)
 }
 const extra=Array.from({length:15},()=>[])
 hand.forEach((q,i)=>extra[i%15].push(q))
 return rows.concat(extra)
}
const priorMixed=buildMixed()
const mixed24=extendMixed(priorMixed)
if(!db.mixed18){
 const previous=db.mixed24?priorMixed:mixed25
 const keep=db.mixed24?3:0
 const answers={},marks={}
 for(let i=keep;i<previous.length;i++){
  const row=previous[i],old=db[i]
  if(!old)continue
  Object.assign(answers,old.a);Object.assign(marks,old.m)
  if(old.done)db.scores.push('Previous mixed set '+(i+1)+' · '+row.filter(q=>old.a[q.id]===q.answer).length+'/'+row.length)
  delete db[i]
 }
 mixed24.forEach((row,i)=>{
  if(i<keep)return
  const a={},m={}
  for(const q of row){
   if(answers[q.id])a[q.id]=answers[q.id]
   if(marks[q.id])m[q.id]=true
  }
  if(Object.keys(a).length||Object.keys(m).length)db[i]={a,m,j:Math.max(0,row.findIndex(q=>!a[q.id])),moved:true}
 })
 db.mixed18=true
 if(db.lastMixed>=oldMixedCount)db.lastMixed=0
 if(db.last>=oldMixedCount&&db.last<solo)db.last=0
 $('prior').hidden=!db.scores.length
 $('records').textContent=db.scores.join('  •  ')
}
// Each line is one fixed form. Only the 1993 papers used scientific calculators throughout.
const mixedCount=17
const yearly=`ab17-76 ab17-78 ab17-79 ab17-80 ab17-84 ab17-85 ab17-87 ab17-88 ab17-90 bc17-82 ab17-3 ab17-5 ab17-7 ab17-8 ab17-9 ab17-11 ab17-17 ab17-20 ab17-30 bc17-1 bc17-14 bc17-22 bc17-26 bc17-28
ab16-76 ab16-79 ab16-80 ab16-87 ab16-88 bc16-78 bc16-82 bc16-83 bc16-87 bc16-88 ab16-4 ab16-6 ab16-7 ab16-10 ab16-12 ab16-13 ab16-18 ab16-20 ab16-21 ab16-24 ab16-26 ab16-28 bc16-1 bc16-11
ab16-77 ab16-82 ab16-83 ab16-84 ab16-85 ab16-90 ab16-91 ab16-92 bc16-86 bc16-90 ab16-1 ab16-2 ab16-3 ab16-5 ab16-8 ab16-11 ab16-15 ab16-16 ab16-19 ab16-25 ab16-27 bc16-10 bc16-12 bc16-16
ab15-77 ab15-79 ab15-80 ab15-83 ab15-85 ab15-87 ab15-88 bc15-77 bc15-90 bc15-92 ab15-1 ab15-3 ab15-5 ab15-7 ab15-17 ab15-19 ab15-20 ab15-22 ab15-23 ab15-28 bc15-12 bc15-22 bc15-23 bc15-27
ab15-76 ab15-78 ab15-82 ab15-84 ab15-86 ab15-89 ab15-91 bc15-76 bc15-87 bc15-91 ab15-2 ab15-6 ab15-9 ab15-10 ab15-11 ab15-13 ab15-14 ab15-15 ab15-16 ab15-27 bc15-1 bc15-2 bc15-6 bc15-26
ab13-79 ab13-84 ab13-88 ab13-91 ab13-92 bc13-76 bc13-84 bc13-85 bc13-91 bc13-92 ab13-1 ab13-3 ab13-6 ab13-8 ab13-9 ab13-12 ab13-14 ab13-16 ab13-18 ab13-19 ab13-20 ab13-23 ab13-26 bc13-14
ab13-76 ab13-77 ab13-78 ab13-82 ab13-83 ab13-85 ab13-86 ab13-87 bc13-77 bc13-80 ab13-2 ab13-4 ab13-5 ab13-7 ab13-13 ab13-15 ab13-17 ab13-21 ab13-22 bc13-1 bc13-5 bc13-6 bc13-16 bc13-18
ab12-86 ab12-87 ab12-91 bc12-77 ga-17 ga-18 ga-19 gb-15 gb-22 gb-24 ab12-2 ab12-11 ab12-13 ab12-14 ab12-15 ab12-21 ab12-22 ab12-27 ab12-28 bc12-7 bc12-18 bc12-24 ga-6 ga-8
ab12-78 ab12-82 ab12-84 ab12-88 bc12-83 bc12-88 ga-20 ga-22 ga-24 gb-19 ab12-1 ab12-3 ab12-4 ab12-5 ab12-16 ab12-19 ab12-20 ab12-24 ab12-26 bc12-3 bc12-28 ga-2 ga-3 gb-2
ab12-76 ab12-77 ab12-80 ab12-85 bc12-78 bc12-81 bc12-85 bc12-92 gb-16 gb-21 ab12-7 ab12-8 ab12-9 ab12-10 ab12-12 ab12-18 bc12-1 ga-1 ga-5 ga-9 ga-11 ga-13 gb-5 gb-6
ab08-76 ab08-77 ab08-78 ab08-80 ab08-81 ab08-82 ab08-84 ab08-87 ab08-89 ab08-90 ab08-1 ab08-2 ab08-3 ab08-4 ab08-6 ab08-8 ab08-10 ab08-11 ab08-14 ab08-16 ab08-21 ab08-24 ab08-25 ab08-28
98ab-77 98ab-79 98ab-81 98ab-82 98ab-89 98ab-90 98ab-92 98bc-79 98bc-90 98bc-91 98ab-1 98ab-6 98ab-8 98ab-10 98ab-12 98ab-14 98ab-16 98ab-17 98ab-22 98ab-24 98bc-5 98bc-6 98bc-8 98bc-15
98ab-76 98ab-78 98ab-80 98ab-83 98ab-85 98ab-87 98bc-80 98bc-81 98bc-88 98bc-92 98ab-3 98ab-4 98ab-7 98ab-11 98ab-13 98ab-15 98ab-18 98ab-19 98ab-26 98ab-28 98bc-3 98bc-16 98bc-20 98bc-23
97ab-76 97ab-78 97ab-79 97ab-82 97ab-85 97ab-88 97ab-89 97bc-79 97bc-82 97bc-85 97ab-4 97ab-10 97ab-11 97ab-14 97ab-15 97ab-19 97ab-21 97ab-22 97ab-25 97bc-7 97bc-8 97bc-10 97bc-16 97bc-22
97ab-77 97ab-80 97ab-81 97ab-86 97ab-90 97bc-78 97bc-80 97bc-81 97bc-88 97bc-89 97ab-1 97ab-2 97ab-7 97ab-12 97ab-17 97ab-24 97bc-1 97bc-3 97bc-5 97bc-6 97bc-9 97bc-12 97bc-23 97bc-25
93ab-3 93ab-10 93ab-26 93ab-36 93ab-37 93ab-38 93ab-39 93bc-3 93bc-9 93bc-22 93ab-8 93ab-12 93ab-16 93ab-19 93ab-24 93ab-27 93ab-35 93bc-7 93bc-14 93bc-15 93bc-24 93bc-36 93bc-37 93bc-42
93ab-1 93ab-6 93ab-7 93ab-21 93ab-25 93bc-10 93bc-17 93bc-26 93bc-29 93bc-34 93ab-4 93ab-5 93ab-14 93ab-15 93ab-18 93ab-28 93ab-31 93ab-34 93ab-43 93ab-44 93bc-2 93bc-4 93bc-12 93bc-41
bc20-76 bc20-77 bc20-78 bc20-83 bc20-84 bc20-86 bc20-88 bc20-90 bc20-1 bc20-2 bc20-3 bc20-6 bc20-8 bc20-9 bc20-10 bc20-11 bc20-12 bc20-14 bc20-20 bc20-23 bc20-24 bc20-25 bc20-29
bc18-76 bc18-77 bc18-80 bc18-81 bc18-82 bc18-84 bc18-85 bc18-1 bc18-2 bc18-3 bc18-4 bc18-5 bc18-7 bc18-8 bc18-9 bc18-11 bc18-12 bc18-14 bc18-15 bc18-16 bc18-17 bc18-18 bc18-20 bc18-21 bc18-26
ab17-77 ab17-81 ab17-83 ab17-86 bc17-76 bc17-79 bc17-85 bc17-88 ab17-1 ab17-2 ab17-4 ab17-6 ab17-10 ab17-12 ab17-15 ab17-16 ab17-18 ab17-19 ab17-21 ab17-25 ab17-26 ab17-27 ab17-28 ab17-29 bc17-2 bc17-6 bc17-9 bc17-12 bc17-17 bc17-18
ab16-86 bc16-76 bc16-81 bc16-84 ab16-9 bc16-23 bc16-26
bc15-86 ab15-4 ab15-12 ab15-25 bc15-11
bc14-76 bc14-77 bc14-79 bc14-80 bc14-85 bc14-89 bc14-91 bc14-1 bc14-4 bc14-6 bc14-9 bc14-11 bc14-14 bc14-18 bc14-19 bc14-21 bc14-22 bc14-28
ab13-11 ab13-24 ab13-28 bc13-2 bc13-10 bc13-13 bc13-20 bc13-22
ab12-90 bc12-76 gb-17 ab12-17 bc12-6 bc12-10 bc12-20 ga-10
ab08-83 ab08-86 ab08-92 ab08-5 ab08-7 ab08-12 ab08-13 ab08-18 ab08-19 ab08-20 ab08-22 ab08-23 ab08-26 ab08-27
98ab-88 98ab-91 98bc-82 98ab-2 98ab-5 98ab-9 98ab-20 98ab-23 98bc-1 98bc-4 98bc-28
97bc-86 97ab-3 97ab-5 97ab-6 97ab-8 97ab-13 97ab-18 97bc-4 97bc-19
93ab-17 93ab-22 93ab-23 93ab-29 93ab-32 93ab-41 93bc-18 93bc-21 93bc-32 93bc-33 93bc-35 93bc-39
88ab-1 88ab-4 88ab-5 88ab-6 88ab-7 88ab-8 88ab-9 88ab-10 88ab-11 88ab-12 88ab-13 88ab-14 88ab-15 88ab-16 88ab-17 88ab-18 88ab-19 88ab-20 88ab-23 88ab-25 88ab-26 88ab-27 88ab-28 88ab-29 88ab-33 88ab-37 88ab-38 88ab-39 88ab-40 88ab-41 88ab-42 88ab-45 88bc-1 88bc-2 88bc-3 88bc-4 88bc-5 88bc-6 88bc-8 88bc-9 88bc-10 88bc-11 88bc-14 88bc-16 88bc-17 88bc-18 88bc-19 88bc-22 88bc-24 88bc-26 88bc-27 88bc-28 88bc-31 88bc-35 88bc-37 88bc-40 88bc-41 88bc-42 88bc-45
85ab-1 85ab-2 85ab-3 85ab-4 85ab-5 85ab-6 85ab-7 85ab-8 85ab-9 85ab-10 85ab-11 85ab-13 85ab-16 85ab-17 85ab-18 85ab-20 85ab-22 85ab-23 85ab-24 85ab-25 85ab-27 85ab-28 85ab-29 85ab-30 85ab-31 85ab-32 85ab-33 85ab-36 85ab-37 85ab-38 85ab-39 85ab-40 85ab-41 85ab-42 85ab-43 85bc-1 85bc-2 85bc-3 85bc-6 85bc-7 85bc-8 85bc-9 85bc-11 85bc-12 85bc-13 85bc-16 85bc-17 85bc-19 85bc-20 85bc-21 85bc-22 85bc-23 85bc-25 85bc-26 85bc-27 85bc-28 85bc-29 85bc-32 85bc-38 85bc-40 85bc-43 85bc-45
73ab-1 73ab-3 73ab-4 73ab-5 73ab-6 73ab-9 73ab-10 73ab-11 73ab-14 73ab-18 73ab-20 73ab-21 73ab-22 73ab-23 73ab-25 73ab-26 73ab-27 73ab-30 73ab-32 73ab-33 73ab-36 73ab-38 73ab-39 73ab-40 73ab-41 73ab-42 73ab-44 73ab-45 73bc-1 73bc-2 73bc-3 73bc-4 73bc-5 73bc-7 73bc-8 73bc-11 73bc-12 73bc-18 73bc-20 73bc-26 73bc-27 73bc-28 73bc-31 73bc-32 73bc-37 73bc-39 73bc-43 73bc-45
69ab-3 69ab-4 69ab-5 69ab-6 69ab-7 69ab-9 69ab-11 69ab-13 69ab-15 69ab-16 69ab-17 69ab-18 69ab-19 69ab-20 69ab-21 69ab-22 69ab-23 69ab-24 69ab-25 69ab-26 69ab-27 69ab-29 69ab-30 69ab-32 69ab-34 69ab-36 69ab-38 69ab-39 69ab-40 69ab-41 69ab-42 69ab-43 69ab-45 69bc-2 69bc-3 69bc-8 69bc-10 69bc-12 69bc-14 69bc-22 69bc-28 69bc-38 69bc-42
gn-11 gn-12 gn-13 gn-14 gn-1 gn-2 gn-3 gn-4 gn-5 gn-6 gn-7 gn-8 gn-16`.split('\n').map((line,i)=>line.split(' ').map((id,j)=>{
 const q=byId.get(id)
 const calc=i<mixedCount?j<10:partB.has(id)
 return {...q,calc,scientific:calc&&q.scientific}
}))
const yearName=i=>yearly[i][0].source.match(/^\d{4}/)?.[0]||'Course guide'
if(!db.yearly){
 const answers={},marks={},offset=yearly.length-solo
 for(let i=0;i<solo;i++){
  const old=db[i]
  if(!old)continue
  if(old.done)db.scores.push('Previous mixed set '+(i+1)+' · '+mixed24[i].filter(q=>old.a[q.id]===q.answer).length+'/'+mixed24[i].length)
  Object.assign(answers,old.a);Object.assign(marks,old.m)
  delete db[i]
 }
 for(const id of Object.keys(db).filter(k=>/^\d+$/.test(k)).map(Number).sort((a,b)=>b-a)){
  const entry=db[id];delete db[id];db[id+offset]=entry
 }
 for(const prop of ['last','lastHand','lastTarget'])if(db[prop]>=solo)db[prop]+=offset
 yearly.forEach((row,i)=>{
  const a={},m={}
  for(const q of row){
   if(answers[q.id])a[q.id]=answers[q.id]
   if(marks[q.id])m[q.id]=true
  }
  if(Object.keys(a).length||Object.keys(m).length)db[i]={a,m,j:Math.max(0,row.findIndex(q=>!a[q.id])),moved:true}
 })
 db.yearly=true
 $('prior').hidden=!db.scores.length
 $('records').textContent=db.scores.join('  •  ')
}
solo=yearly.length
const calcCount=i=>yearly[i].filter(q=>q.calc).length
finals.splice(0,finals.length,...yearly,...hand25)
const targetStart=finals.length
const targetTitle='Targeted AB Finals FINALS'
const targetPapers=[]
// Keep each year together. Leave the original bank and scores untouched.
for(const year of ['17','16','15','13','12','08']){
 const name='20'+year+' AB'+(year==='15'?' International':year==='08'?' Practice':'')
 const slug='targeted-ab-20'+year
 const num=q=>Number(q.id.split('-')[1])
 const rows=[...byId.values()].filter(q=>q.id.startsWith('ab'+year+'-')).sort((a,b)=>num(a)-num(b))
 const calcIds=new Set(rows.filter(q=>q.calc||q.id==='ab16-86').map(q=>q.id))
 for(const q of rows){
  if(calcIds.size>=10)break
  if(num(q)>=76)calcIds.add(q.id)
 }
 const calculator=rows.filter(q=>calcIds.has(q.id)).map(q=>({...q,calc:true}))
 const hand=rows.filter(q=>!calcIds.has(q.id))
 const take=24-calculator.length
 // Include a Unit 2 question on the 2016 final while preserving section order.
 const main=hand.slice(0,take)
 if(year==='16')main[take-1]=hand.find(q=>q.id==='ab16-25')
 const bonus=hand.filter(q=>!main.includes(q))
 targetPapers.push({name,slug,calculator,manual:main})
 finals.push([...calculator,...main])
 if(hand.length>take){
  targetPapers.push({name:name+' bonus',slug:slug+'-bonus',calculator:[],manual:bonus})
  finals.push(bonus)
 }
}
const series=i=>i>=targetStart?'target':i>=solo?'hand':'mixed'
function testName(i){
 if(i>=targetStart)return targetPapers[i-targetStart].name
 if(i>=solo)return i===solo+handCount?'Bonus set':'No calculator '+(i-solo+1)
 if(i<mixedCount)return yearName(i)+' · Mixed final '+(i+1)
 return yearName(i)+' · Bonus'
}

function linkedTest(){
 const index=targetPapers.findIndex(p=>location.hash==='#'+p.slug)
 if(index>=0)return targetStart+index
 const mixed=location.hash.match(/^#mixed-(\d+)$/)
 if(mixed&&+mixed[1]>0&&+mixed[1]<=solo)return +mixed[1]-1
 const m=location.hash.match(/^#no-calc(?:-(\d+))?$/)
 if(!m)return null
 const n=Number(m[1]||1)
 return solo+(n>=1&&n<=handCount+1?n-1:0)
}
let t=linkedTest()??db.last??solo,s,list
const count=o=>Object.keys(o.a).length
const total=(a,o)=>a.filter(q=>o.a[q.id]===q.answer).length
function saveProgress(){
 try{localStorage.setItem(key,JSON.stringify(db))}catch{$('save').textContent='Progress in this tab only'}
}
function elapsed(c){return c.ms+(c.start==null?0:Math.max(0,Date.now()-c.start))}
function pauseClock(c){
 if(c?.start!=null){c.ms=elapsed(c);delete c.start}
}
function formatTime(seconds){
 const pad=x=>String(x).padStart(2,'0')
 return (seconds>=3600?Math.floor(seconds/3600)+':':'')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60)
}
function tick(){
 const c=s.clock,ms=elapsed(c),left=c.min*60000-ms,over=c.down&&left<=0
 const next=s.done||!c.down?formatTime(Math.floor(ms/1000)):over?'00:00':formatTime(Math.ceil(left/1000))
 if($('time').textContent!==next)$('time').textContent=next
 $('clock').className=over?'over':''
 const note=s.done?'Time spent':over?'Time’s up! You can still finish and submit.':c.start!=null?'Running':c.ms?'Paused':c.down?'No automatic submission':'Start when ready'
 if($('clockNote').textContent!==note)$('clockNote').textContent=note
 $('toggleTime').hidden=s.done||over
}
function showClock(){
 const c=s.clock??={ms:0,min:50,down:false}
 const active=c.start!=null,locked=active||c.ms>0
 $('clock').hidden=!!s.done&&!locked
 $('mode').hidden=!!s.done
 $('mode').disabled=locked
 $('mode').value=c.down?'down':'up'
 $('duration').hidden=!c.down||locked||!!s.done
 $('minutes').value=c.min
 $('toggleTime').textContent=active?'Pause':locked?'Resume':'Start'
 $('resetTest').hidden=!!s.done
 $('resetTime').hidden=!!s.done
 $('resetTime').disabled=!locked
 tick()
}
$('mode').onchange=()=>{s.clock.down=$('mode').value==='down';showClock();saveProgress()}
$('minutes').oninput=()=>{if($('minutes').checkValidity()&&$('minutes').value){s.clock.min=Number($('minutes').value);tick();saveProgress()}}
$('minutes').onchange=()=>{$('minutes').value=s.clock.min}
$('toggleTime').onclick=()=>{
 const c=s.clock
 if(c.start!=null)pauseClock(c)
 else c.start=Date.now()
 showClock();saveProgress()
}
$('resetTime').onclick=()=>{
 if(!confirm('Reset only the timer? Your answers will stay saved.'))return
 s.clock.ms=0;delete s.clock.start;showClock();saveProgress()
}
$('resetTest').onclick=()=>{
 const name=testName(t)
 if(!confirm('Reset '+name+'? This clears answers, marks and time for this test only.'))return
 const {down,min}=s.clock
 db[t]={a:{},m:{},j:0,clock:{ms:0,down,min}}
 load(t)
 if(scrollY>100)scrollTo(0,0)
}
function load(i){
 if(s&&Number(i)!==t)pauseClock(s.clock)
 t=db.last=Number(i)
 const targeted=t>=targetStart,hand=series(t)==='hand'
 if(targeted)db.lastTarget=t;else if(hand){db.lastHand=t}else db.lastMixed=t
 const hash=targeted?'#'+targetPapers[t-targetStart].slug:hand?'#no-calc-'+(t-solo+1):'#mixed-'+(t+1)
 if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash)
 $('targetStart').textContent=targeted?'Mixed finals':targetTitle
 $('soloStart').textContent=hand?'Mixed finals':'No-calculator finals'
 $('soloInfo').hidden=!hand
 $('headline').textContent=hand?'No-calculator finals':t<mixedCount?testName(t):'Bonus practice'
 $('summary').textContent=hand?'Units 1–6.12 · 24 finals of 25 questions + 20 bonus MCQs':t<mixedCount?'Units 1–6.12 · 17 single-year finals of 24 questions · '+calcCount(t)+' calculator first, then '+(24-calcCount(t))+' no calculator':''
 if(targeted){
  $('headline').textContent=targetTitle
  const {calculator,manual}=targetPapers[t-targetStart]
  $('summary').textContent=testName(t)+' · Units 1–6.12 · '+(calculator.length?calculator.length+' calculator, then ':'')+manual.length+' no calculator · '+(calculator.length+manual.length)+' MCQs'
 }else if(!hand&&t>=mixedCount)$('summary').textContent='Extra questions · '+testName(t)
 list=finals[t];s=db[t]??={a:{},m:{},j:0};draw()
}
function go(i){s.j=i;draw();if(scrollY>100)scrollTo(0,0)}
function draw(){
 showClock();saveProgress()
 $('tests').innerHTML=finals.map((arr,i)=>{
 if(series(t)!==series(i))return ''
 let o=db[i],status=o?.done?total(arr,o)+'/'+arr.length+' correct':o&&count(o)?count(o)+' answered':arr.length+' MCQs'
 return '<option value="'+i+'">'+testName(i)+(i<mixedCount?' · '+calcCount(i)+' calc':'')+' · '+status+'</option>'}).join('')
 $('tests').value=t
 const j=s.j,q=list[j],n=list.length,done=s.done,a=s.a[q.id],ok=a===q.answer
 const split=t>=targetStart?targetPapers[t-targetStart].calculator.length:t<solo&&calcCount(t)<n?calcCount(t):0
 $('sectionNote').hidden=!split||done
 $('sectionNote').textContent=j<split?'Calculator allowed · Questions 1–'+split:(j===split?'Put your calculator away':'No calculator')+' · Questions '+(split+1)+'–'+n
 $('num').textContent='Question '+(j+1)+' of '+n
 $('src').textContent=q.source+' · '+(q.scientific?'Scientific calculator':q.calc?'Calculator':'No calculator')
 $('mark').textContent=s.m[q.id]?'★ Marked':'☆ Mark'
 $('mark').onclick=()=>{s.m[q.id]=!s.m[q.id];draw()}
 $('pic').src=window.questionsImages[q.id];$('pic').alt=q.source+' multiple-choice question'
 $('options').replaceChildren()
 for(const l of q.choices){
 let b=document.createElement('button');b.textContent=l;b.setAttribute('aria-pressed',l===a)
 b.className=done?(l===q.answer?'right':l===a?'wrong':''):l===a?'pick':''
 if(!done)b.onclick=()=>{if(l===a)delete s.a[q.id];else s.a[q.id]=l;draw()}
 else b.setAttribute('aria-disabled','true')
 $('options').append(b)
 }
 $('why').hidden=!done
 $('why').className=ok?'right':'wrong'
 $('why').textContent=done?((ok?'Correct':a?'You chose '+a:'Skipped')+' · Answer '+q.answer+' · Unit '+q.unit+'\n'+q.why):''
 $('solution').hidden=!(done && q.solution)
 if(done && q.solution) $('worked').src=window.solutionsImages[q.id]
 $('history').hidden=!s.moved||done
 $('history').textContent=t<solo?'Mixed sets changed. Your answers and marks moved with the questions. Timers restarted.':'Finals now have 25 questions. Your answers and marks moved with them. Finish any blanks before you submit.'
 $('prev').disabled=!j;$('prev').onclick=()=>go(j-1)
 let skip=list.findIndex(x=>!s.a[x.id])
 $('next').textContent=j<n-1?'Next →':done?'Review from start':skip>=0?'First blank':'Submit'
 $('next').onclick=()=>j<n-1?go(j+1):done?go(0):skip>=0?go(skip):grade()
 const pts=total(list,s)
 $('score').textContent=done?pts+' / '+n+' · '+Math.round(100*pts/n)+'%':count(s)+' of '+n+' answered'
 $('bar').max=n;$('bar').value=done?pts:count(s)
 $('jump').innerHTML=''
 for(let c of [true,false]){
 if(!list.some(x=>x.calc===c))continue
 let nav=document.createElement('nav'),title=document.createElement('small')
 title.textContent=split?(c?'Calculator · 1–'+split:'No calculator · '+(split+1)+'–'+n):c?'Calculator':'No calculator';$('jump').append(title,nav)
 list.forEach((x,i)=>{
 if(x.calc!==c)return
 const b=document.createElement('button');b.textContent=i+1
 b.className=(done?s.a[x.id]===x.answer?'right':'wrong':s.a[x.id]?'answered':'')+(j===i?' on':'')+(s.m[x.id]?' flag':'')
 b.onclick=()=>go(i);nav.append(b)
 })
 }
 $('mix').textContent=[1,2,3,4,5,6].map(u=>'U'+u+' · '+list.filter(x=>x.unit===u).length).join('   ')
 $('coverage').hidden=done
 $('stats').innerHTML=done?[1,2,3,4,5,6].map(u=>{let a=list.filter(x=>x.unit===u);return '<div class=unit>Unit '+u+'<b>'+total(a,s)+' / '+a.length+'</b></div>'}).join(''):''
 $('grade').textContent=done?'Retake this set':'Submit answers'
}
function grade(){
 if(s.done){if(confirm('Clear this set’s score and answers for a new attempt?')){delete db[t];load(t);go(0)}return}
 let left=list.length-count(s)
 if(confirm((left?left+' unanswered. Blanks count as incorrect. ':'')+'Submit this set for grading?')){
 pauseClock(s.clock);s.done=true;go(Math.max(0,list.findIndex(x=>s.a[x.id]!==x.answer)))
 }
}
$('tests').onchange=e=>load(e.target.value)
$('grade').onclick=grade
$('scan').onclick=()=>{$('large').src=$('pic').src;$('zoom').showModal()}
$('solution').onclick=()=>{$('large').src=$('worked').src;$('zoom').showModal()}
$('targetStart').onclick=()=>load(t>=targetStart?(db.lastMixed??0):(db.lastTarget??targetStart))
$('soloStart').onclick=()=>load(series(t)==='hand'?(db.lastMixed??0):(db.lastHand??solo))
window.addEventListener('hashchange',()=>load(linkedTest()??db.lastMixed??0))
load(t)

setInterval(tick,250)
