'use strict';
// This script only declares helpers. Initialization and rendering are owned by app-v1.4.js.
const trainingLevels=['New to lifting','Some experience','Experienced'];
const trainingGoals=['Strength and body recomposition','Build muscle','Get stronger','Improve fitness','Lose body fat'];
const dayShort=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function coachName(){
  return (String(db.settings.coach||'').trim().slice(0,20)||'Spruce');
}
function profileGoal(){return trainingGoals.includes(db.settings.goal)?db.settings.goal:trainingGoals[0]}
function unitOptions(){
  return sel('units',[['lb','Pounds (lb)'],['kg','Kilograms (kg)']],unit(),'data-profile-units');
}
function profileFields(setup) {
  return `<div class="grid2">
    ${field('First name',input('firstName',db.settings.firstName||'','text','maxlength="36" autocomplete="given-name" placeholder="Optional"'))}
    ${field('Coach name',input('coach',coachName(),'text','maxlength="20" placeholder="Spruce"'))}
    ${field('Weight unit',unitOptions())}
    ${setup?`<label class="field"><span>Starting weight (<span id="setup-unit">${unit()}</span>)</span><input type="number" name="initial" inputmode="decimal" placeholder="Optional" min="0.1" step="any"></label>`:field('Experience',sel('level',trainingLevels,db.settings.level||trainingLevels[1]))}
  </div>
  ${setup?field('Lifting experience',sel('level',trainingLevels,trainingLevels[0])):''}
  ${field('Main goal',sel('goal',trainingGoals,profileGoal()))}`;
}
function settingsProfile(){
  return `<section class="card"><div class="row between"><h2>Training profile</h2>${btn('Invite a friend','inviteFriend','','small outline','share')}</div>
    <form data-form="hosProfile" class="stack">${profileFields(false)}<button class="primary full">Save profile</button></form>
    <small>Change your training days in My programs. Weight units change how values are shown and entered. Backups and CSV files keep weights in pounds.</small>
    ${btn('Import a program','importProgram','','outline full','dumbbell')}</section>`;
}
function selectablePlans(){return [...STARTERS,V40]}
function defaultSlots(id){
  const p=selectablePlans().find(p=>p.id===id);
  return p?p.days.flatMap((day,i)=>day.items.length?[i]:[]):[0,2,4];
}
function slotButtons(id){
  const slots=defaultSlots(id);
  return dayShort.map((day,i)=>`<label><input type="checkbox" value="${i}" name="days" ${slots.includes(i)?'checked':''}><span>${day}</span></label>`).join('');
}
function setupHome(){
  const first=STARTERS[0];
  return `<form id="welcome" class="stack" data-form="hosSetup">
    <div class="setup-heading"><div class="eyebrow">Your training profile</div><h1>Welcome to HOS</h1>
      <p class="muted">Your logs stay on this device. Enter your own lifting weights as you train.</p>
    </div>
    <section class="card">${profileFields(true)}</section>
    <section class="card"><h2>Build your week</h2>
      ${field('Starting program',sel('plan',[...selectablePlans().map(p=>[p.id,p.name+' · '+defaultSlots(p.id).length+' days']),['build','Build your own']],first.id,'id="setup-plan"'))}
      <fieldset class="training-slots"><legend>Available training days</legend><div id="setup-days">${slotButtons(first.id)}</div></fieldset>
      <small id="slot-help" aria-live="polite">Choose ${defaultSlots(first.id).length} days. You can change these later.</small>
      <button class="primary full" type="submit">Get started</button>
      <small>Already using HOS? Restore your own backup to continue. To use a friend's plan, finish setup and choose Import a program in Settings.</small>
      ${btn('Restore a backup','import','','outline full')}
    </section>
  </form>`;
}
function templateCopy(template,blank=false) {
  const copy=clone(template);
  if(blank)for(const day of copy.days)for(const item of day.items)item.weight=LIBRARY.find(e=>e.id===item.id)?.mode==='bodyweight'?0:'';
  return copy;
}
function freshSetup(){
  db.settings.setupPending=true;
  db.settings.blankLoads=true;
  db.programs=[...selectablePlans(),DEFAULT_PROGRAM,V31,V32].map(p=>templateCopy(p,true));
  db.planTimeline=[];
  db.activeProgram=STARTERS[0].id;
}
function scheduledStarter(id,slots){
  const selected=selectablePlans().find(p=>p.id===id);
  if(id==='build'){
    return {id:uid(),name:'My program',days:dayShort.map((day,i)=>slots.includes(i)?{name:day+' workout',focus:'Customize this workout',items:[]}:{name:'Rest day',focus:'Recovery',items:[]})};
  }
  if(!selected||defaultSlots(id).length!==slots.length)return null;
  const plan=templateCopy(selected,true);
  const lifts=plan.days.filter(d=>d.items.length),off=plan.days.filter(d=>!d.items.length);
  plan.days=dayShort.map((_,i)=>slots.includes(i)?lifts.shift():off.shift());
  return plan;
}
function saveTrainingProfile(form,setup) {
  const f=new FormData(form),v=k=>String(f.get(k)??'').trim();
  const newUnit=v('units')==='kg'?'kg':'lb';
  const slots=Array.from(form.querySelectorAll('[name="days"]:checked'),el=>Number(el.value));
  let plan,initial;
  if(setup){
    if(!db.settings.setupPending)return;
    plan=scheduledStarter(v('plan'),slots);
    if(!plan||!slots.length){toast(v('plan')==='build'?'Select your training days.':'Choose '+defaultSlots(v('plan')).length+' training days.');return}
    initial=v('initial')?toLb(v('initial'),null,newUnit):null;
    if(v('initial')&&(!Number.isFinite(initial)||initial<1||initial>1500)){toast('Check your starting weight and unit.');return}
  }
  const old=clone(db);
  Object.assign(db.settings,{firstName:v('firstName').slice(0,36),coach:v('coach').slice(0,20)||'Spruce',level:v('level'),goal:v('goal'),units:newUnit});
  if(setup){
    db.settings.setupPending=false;db.settings.trainingDays=slots;
    if(initial!=null){
      db.startingWeight={weight:initial,note:''};
      db.weights.push({id:uid(),date:today(),weight:initial,created:new Date().toISOString(),comparable:true,notes:''});
    }
    db.programs=[plan,...db.programs.filter(p=>p.id!==plan.id)];
    db.activeProgram=plan.id;
    db.planTimeline=[{from:today(),program:clone(plan)}];
  }
  if(!save()){db=old;return}
  reportText='';
  if(setup&&v('plan')==='build'){tab='Train';sub='programEdit';editProgramId=plan.id;editDay=slots[0]}
  else if(setup){tab='Home';sub='main';homeDate=today();homeFollow=true}
  render(true);
  toast(setup?'Ready to train'+(db.settings.firstName?', '+db.settings.firstName:'')+'!':'Profile saved');
}
function setupChanged(t){
  if(!db.settings.setupPending)return;
  if(t.id==='setup-plan'){
    $('#setup-days').innerHTML=slotButtons(t.value);
    $('#slot-help').textContent=t.value==='build'?'Pick your days, then add your exercises.':'Choose '+defaultSlots(t.value).length+' days. You can change these later.';
  }
  if(t.name==='units' && $('#setup-unit')){
    const el=$('#welcome [name="initial"]'),old=$('#setup-unit').textContent;
    if(el.value&&old!==t.value){
      const pounds=toLb(el.value,null,old);
      el.value=String(Number((t.value==='kg'?pounds*0.45359237:pounds).toFixed(2)));
    }
    $('#setup-unit').textContent=t.value;
  }
}
