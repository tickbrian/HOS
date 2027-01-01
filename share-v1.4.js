'use strict';

// This format describes seven weekly templates only. Never serialize a user,
// workout, program object or custom exercise directly into a shared file.
const shareInstallURL = 'https://tickbrian.github.io/HOS/';
const shareWeekdays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const shareMaxBytes = 512 * 1024;
const shareModes = ['per hand','total','machine','stack','per side','bodyweight','assistance','smith side'];
const shareEquipment = ['Dumbbell','Barbell','Machine','Cable','Bodyweight','Other','Smith machine','Resistance band','Kettlebell'];
const shareSafeDay = /^(?:Push|Pull|Legs|Upper|Lower|Core|Arms|Full body|Rest|Recovery)(?: [ABC]| day| body| & (?:core|arms))?$/i;
const shareSafeTitle = /^(?:Strength V\d(?:\.\d)?|(?:Beginner )?Full body|Upper \/ Lower|Push \/ Pull \/ Legs|Shared program)$/i;
const shareCardio = new Set(['20 min','Optional','15–20 min','30–45 min walk','Recovery']);

function shareRequire(pass, message='Invalid program file. Ask for a new export from My programs.') {
  if (!pass) throw new Error(message);
}
function shareKeys(record,fields) {
  return record && typeof record==='object' && !Array.isArray(record) &&
    Object.keys(record).length===fields.length && fields.every(k=>Object.hasOwn(record,k));
}
function shareLabel(s) {
  return typeof s==='string' && s.length>0 && s.length<=70 && s.trim()===s &&
    !/[<>\x00-\x1f\x7f-\x9f\u2028-\u202e\u2066-\u2069]/u.test(s);
}
function shareValidate(file) {
  shareRequire(file?.kind==='hos-program' && file.schema===1,'Choose a shared HOS program file. Backups and workout reports cannot be imported here.');
  shareRequire(shareKeys(file,['kind','schema','name','days','customExercises']) && shareLabel(file.name));
  shareRequire(Array.isArray(file.days) && file.days.length===7 && Array.isArray(file.customExercises) && file.customExercises.length<=700);
  const ids=new Set(LIBRARY.map(e=>e.id)), used=new Set();
  file.customExercises.forEach((e,i)=>{
    shareRequire(shareKeys(e,['name','equipment','mode','primary','secondary','perSide','timed']) && shareLabel(e.name));
    shareRequire(shareEquipment.includes(e.equipment) && shareModes.includes(e.mode) && typeof e.perSide==='boolean' && typeof e.timed==='boolean');
    shareRequire(Array.isArray(e.primary) && Array.isArray(e.secondary) && e.primary.length>0);
    const muscles=e.primary.concat(e.secondary);
    shareRequire(muscles.length<=MUSCLES.length && new Set(muscles).size===muscles.length && muscles.every(m=>MUSCLES.includes(m)));
    ids.add('custom:'+i);
  });
  let count=0;
  for (const day of file.days) {
    shareRequire((shareKeys(day,['name','items']) || shareKeys(day,['name','items','cardio']) && shareCardio.has(day.cardio))
      && shareLabel(day.name) && Array.isArray(day.items) && day.items.length<=100);
    for (const e of day.items) {
      shareRequire(shareKeys(e,['id','sets','min','max','rest']));
      shareRequire(ids.has(e.id),'An exercise is missing from this version of HOS. Update the app or ask for a replacement exercise.');
      shareRequire(Number.isInteger(e.sets) && e.sets>=1 && e.sets<=20 &&
        Number.isInteger(e.min) && Number.isInteger(e.max) && e.min>=1 && e.max>=e.min && e.max<=999 &&
        Number.isInteger(e.rest) && e.rest>=120 && e.rest<=180,'Check each exercise’s set count, rep range and rest time.');
      used.add(e.id); count++;
    }
  }
  shareRequire(count>0,'Add at least one exercise before sharing a program.');
  shareRequire(file.customExercises.every((_,i)=>used.has('custom:'+i)));
  return file;
}
function shareTemplate(program) {
  const positions=new Map(), customExercises=[];
  const days=program.days.map((d,i)=>({
    name:!d.items.length?'Rest day':shareSafeDay.test(d.name)?d.name:shareWeekdays[i]+' workout',
    ...(shareCardio.has(d.cardio)?{cardio:d.cardio}:{}),
    items:d.items.map(item=>{
      let id=item.id;
      if (!LIBRARY.some(e=>e.id===id)) {
        const x=db.customExercises.find(e=>e.id===id);
        shareRequire(x,'Replace the missing exercise before sharing this program.');
        if (!positions.has(id)) {
          positions.set(id,customExercises.length);
          customExercises.push({name:'Custom exercise '+(customExercises.length+1),equipment:shareEquipment.includes(x.equipment)?x.equipment:'Other',
            mode:x.mode,primary:[...x.primary],secondary:[...x.secondary],perSide:!!x.perSide,timed:!!x.timed});
        }
        id='custom:'+positions.get(id);
      }
      return {id,sets:item.sets,min:item.min,max:item.max,rest:restLimit(item.rest)};
    })
  }));
  const file=shareValidate({kind:'hos-program',schema:1,name:shareSafeTitle.test(program.name)?program.name:'Shared program',days,customExercises});
  return {file,localNames:[...positions.keys()].map(id=>ex(id).name)};
}
function sharePreview(file) {
  return file.days.map((d,i)=>{
    const rows=d.items.map(item=>{
      const lift=item.id.startsWith('custom:')?file.customExercises[Number(item.id.slice(7))]:ex(item.id);
      const range=item.min===item.max?item.min:item.min+'–'+item.max;
      return '<div class="listitem"><div class="grow">'+esc(lift.name)+'<small style="display:block">'+item.sets+' × '+range+
        (lift.timed?' s':lift.perSide || item.id==='hammer-db'?' each side':' reps')+' · '+item.rest+' s rest</small></div></div>';
    }).join('');
    const label=shareWeekdays[i]+' · '+(d.items.length?d.name:'Rest day');
    const cardio=d.cardio?'<small style="display:block">Cardio · '+esc(d.cardio)+'</small>':'';
    return rows?'<details><summary style="cursor:pointer;padding:9px 0">'+esc(label)+' ('+d.items.length+')</summary>'+rows+cardio+'</details>':'<small>'+esc(label)+'</small>'+cardio;
  }).join('');
}
function shareDialog(title,body) {
  showModal('<div class="stack" style="overflow-wrap:anywhere;min-width:0"><div class="row between"><h2>'+esc(title)+'</h2>'+btn('Close','close','','small ghost')+'</div>'+body+'<small id="share-feedback" role="status" aria-live="polite"></small></div>');
  modal.scrollTop=0;
  const feedback=mc.querySelector('#share-feedback');
  return message=>{feedback.textContent=message};
}
function shareButton(id,label,primary=false) {
  return '<button type="button" id="share-'+id+'" class="'+(primary?'primary':'outline')+' full">'+esc(label)+'</button>';
}
function shareProgram(id) {
  const program=db.programs.find(p=>p.id===id);
  if (!program) return toast('Program unavailable.');
  let payload;
  try { payload=shareTemplate(program) } catch(error) {return toast(error.message)}
  const {file,localNames}=payload;
  const aliases=localNames.map((name,i)=>field('Public name for '+esc(name),
    '<input type="text" maxlength="70" id="share-alias-'+i+'" value="'+esc(file.customExercises[i].name)+'" required>')).join('');
  const feedback=shareDialog('Share program',
    '<h3>'+esc(file.name)+'</h3><small>Shares the saved weekly schedule, exercises, sets, rep ranges and rests. Weights, notes, history and profile stay on this device.</small>'+
    (aliases?'<small>Custom lifts use generic names. Enter public names below if you want your friend to recognize them.</small>'+aliases:'')+
    '<div id="share-preview">'+sharePreview(file)+'</div>'+
    shareButton('file',navigator.share && navigator.canShare?'Share program file':'Download program file',true)+
    '<small>To load the file, open HOS and choose Train → My programs → Import program.</small>');
  function updateLabels() {
    const labels=localNames.map((_,i)=>mc.querySelector('#share-alias-'+i).value.trim());
    if (!labels.every(shareLabel)) return false;
    labels.forEach((label,i)=>{file.customExercises[i].name=label});
    return true;
  }
  localNames.forEach((_,i)=>{
    mc.querySelector('#share-alias-'+i).onchange=()=>{if(updateLabels())mc.querySelector('#share-preview').innerHTML=sharePreview(file)};
  });
  const button=mc.querySelector('#share-file');
  button.onclick=async()=>{
    if (button.disabled) return;
    if (!updateLabels()) return feedback('Use a short public name for each custom exercise. Leave out angle brackets.');
    const content=JSON.stringify(file),name='HOS-program.json';
    const requestDownload=()=>{download(name,content);feedback('Download requested. Send HOS-program.json to your friend.')};
    button.disabled=true;
    try {
      let data;
      if (navigator.share && navigator.canShare && typeof File!=='undefined') {
        try {
          const files=[new File([content],name,{type:'application/json'})];
          if(navigator.canShare({files})) data={files};
        } catch (_) { /* unsupported file sharing */ }
      }
      if (data) {
        try {await navigator.share(data)}
        catch(error){if(error.name!=='AbortError')requestDownload()}
      } else requestDownload();
    } catch (_) {feedback('The file could not be saved. Try again in your browser.')}
    finally {button.disabled=false}
  };
}
function shareUnique(label,taken) {
  let name=label,n=2;
  while(taken.has(name.toLowerCase())) name=label+' ('+(n++)+')';
  taken.add(name.toLowerCase());
  return name;
}
function shareLocalCopy(file) {
  shareValidate(file);
  const taken=new Set(lib().map(e=>e.name.toLowerCase()));
  const customExercises=file.customExercises.map(e=>({
    id:uid(),name:shareUnique(e.name,taken),equipment:e.equipment,mode:e.mode,primary:[...e.primary],secondary:[...e.secondary],
    perSide:e.perSide,timed:e.timed,cue:'',increment:e.mode==='bodyweight'?0:5
  }));
  const days=file.days.map(d=>({
    name:d.items.length?d.name:'Rest day',focus:'',...(d.cardio?{cardio:d.cardio}:{}),
    items:d.items.map(e=>{
      const lift=e.id.startsWith('custom:')?customExercises[Number(e.id.slice(7))]:ex(e.id);
      return {id:lift.id,weight:lift.mode==='bodyweight'?0:'',sets:e.sets,min:e.min,max:e.max,rest:e.rest};
    })
  }));
  const name=shareUnique(file.name==='Shared program'?file.name:file.name+' · shared',new Set(db.programs.map(p=>p.name.toLowerCase())));
  return {program:{id:uid(),name,days},customExercises};
}
function shareConfirm(file) {
  const {program,customExercises}=shareLocalCopy(file);
  const feedback=shareDialog('Import program',
    '<h3>'+esc(program.name)+'</h3><small>'+program.days.filter(d=>d.items.length).length+' training days per week'+
    (customExercises.length?' · '+customExercises.length+' new custom exercises':'')+'</small>'+
    '<small>This adds a separate copy with no starting loads. Your current program and history stay in place.</small>'+
    '<div>'+sharePreview(file)+'</div>'+shareButton('save','Save a copy',true));
  const saveButton=mc.querySelector('#share-save');
  saveButton.onclick=()=>{
    if (saveButton.disabled) return;
    saveButton.disabled=true;
    const previous=db.programs,oldCustom=db.customExercises;
    db.programs=[...previous,program];
    db.customExercises=[...oldCustom,...customExercises];
    if (!save()) {
      db.programs=previous;
      db.customExercises=oldCustom;
      saveButton.disabled=false;
      return feedback('Could not save this copy. Free up device storage and try again.');
    }
    modal.close();
    tab='Train'; sub='programs'; mode='Strength';
    render(true);
    toast('Program added. Choose Activate / schedule when ready.');
  };
}
function importProgram() {
  const picker=document.createElement('input');
  picker.type='file'; picker.accept='.json,application/json'; picker.hidden=true;
  document.body.append(picker);
  picker.oncancel=()=>picker.remove();
  picker.onchange=async()=>{
    const file=picker.files?.[0];
    picker.remove();
    if(!file)return;
    if(file.size>shareMaxBytes)return toast('Choose an HOS program under 512 KB.');
    let data;
    try {data=JSON.parse(await file.text())}
    catch (_) {return toast('Unable to read this file. Choose an HOS program JSON file.')}
    try {shareConfirm(data)} catch (error) {toast(error.message)}
  };
  picker.click();
}
function inviteFriend() {
  const url=shareInstallURL;
  const feedback=shareDialog('Invite a friend',
    '<img src="invite.png" width="222" height="222" alt="QR code to open HOS" style="display:block;width:min(222px,100%);height:auto;margin:auto;border-radius:12px">'+
    '<small style="text-align:center">Scan to open HOS. Each phone keeps its own history.</small>'+
    '<input id="share-url" type="text" aria-label="HOS installation link" readonly value="'+esc(url)+'">'+
    (navigator.share?shareButton('invite','Share link',true):'')+shareButton('copy','Copy link',!navigator.share)+
    '<div class="rule"></div><h3>Install on your phone</h3>'+
    '<small><b>iPhone</b> · Open the link in Safari. Tap Share → Add to Home Screen. Enable Open as Web App if shown, then tap Add.</small>'+
    '<small><b>Android</b> · Open the link in Chrome. Tap the menu and choose Install app or Add to Home screen.</small>'+
    '<small>Open HOS from its new icon before setting up your program. Keep your own backup private.</small>');
  const link=mc.querySelector('#share-url');
  mc.querySelector('#share-copy').onclick=async()=>{
    try {await navigator.clipboard.writeText(url);feedback('Link copied.')}
    catch (_) {link.focus();link.select();link.setSelectionRange(0,url.length);feedback('Press and hold the link, then tap Copy.')}
  };
  if(navigator.share) mc.querySelector('#share-invite').onclick=async()=>{
    try {await navigator.share({title:'HOS',url})}
    catch (error) {if(error.name!=='AbortError')feedback('Try Copy link instead.')}
  };
}
