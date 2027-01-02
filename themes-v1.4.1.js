'use strict';
// Palette choices are local to this installation. Preview colors never enter the training log.
const hosFinishes = [
  ['stealth','Stealth',true,   '#090A0C #252A30 #CBD1D8 #AEB8C4 #CBD1D8 #CBD1D8 #F4F5F7 #AEB8C4 #414850 #69DCA5'],
  ['gunmetal','Gunmetal',true, '#101419 #202831 #67B4FF #68DFBC #AFCFFF #F5C289 #F2F7FA #AABCCC #394856 #68DFBC'],
  ['midnight','Midnight Violet',true,'#110D1C #211832 #C4A1FF #80E2C8 #E8ABFF #FFCD87 #F7F2FF #C2B4D4 #433252 #80E2C8'],
  ['blackout','Blackout',true, '#080808 #1B1A19 #FF944D #BBDC9C #FFB278 #FFD193 #FAF6F3 #C4BBB6 #413C38 #96DCA8'],
  ['carbon','Carbon Red',true, '#0D0C0E #211D20 #FF6473 #81DDB2 #FDA5A6 #FFC879 #FFF4F5 #C6B8BF #463C41 #81DDB2'],
  ['obsidian','Obsidian Gold',true,'#0C0C0B #201F1C #E2C074 #80DCAF #EFD7A0 #FFB46A #FFF9EC #C4BDAE #464237 #80DCAF'],
  ['classic','Classic Dark',true,DARK],
  ['alpine','Alpine Blue',false,'#EAF1F7 #FFFFFF #386497 #087452 #496991 #8C591E #15273C #4C627A #CFDCE8 #027451'],
  ['amethyst','Amethyst',false,'#F2EFFA #FFFFFF #6139A0 #7352AC #8352A6 #8A5521 #261C3B #615374 #DCD6EA #137252'],
  ['solar','Solar Flare',false,'#FCF3EB #FFFEFB #B94D10 #233F68 #294F7D #954F11 #1B2B43 #5F616D #E8DBD0 #167248'],
  ['crimson','Crimson Ice',false,'#EFF1F5 #FFFFFF #B61F43 #546579 #5E617D #8F551B #231F2A #606570 #D3DAE2 #137252'],
  ['champagne','Champagne Gold',false,'#F7F3EB #FFFEFB #856324 #3C515B #5D5764 #87531F #242A2E #635F57 #E1D9C9 #146E51'],
  ['pacific','Pacific',false,  '#EAF6F9 #FFFFFF #02659D #00796F #007784 #915820 #0E3042 #446674 #C9E2E9 #007466'],
  ['evergreen','Evergreen',false,'#EDF4EF #FEFFFC #17583D #896526 #42694B #945718 #163427 #506757 #D1E1D3 #117448'],
  ['royal','Royal',false,      '#F4F0F9 #FFFFFF #461D7C #946600 #634099 #8E5304 #291A42 #605476 #E0D9EC #117047'],
  ['glacier','Glacier Pro',false,THEME],
  ['cobalt','Silver Cobalt',false,{...THEME,bg:'#e9edf1',accent:'#254bdf'}],
  ['lavender','Lavender Mist',false,{...THEME,bg:'#f2eff8',accent:'#7952b3'}],
  ['ember','Porcelain Ember',false,{...THEME,bg:'#f7f4f0',accent:'#b85425'}]
].map(([id,name,dark,colors])=>{
  const keys=['bg','card','accent','success','cardio','amber','ink','muted','line','gain'];
  const palette=typeof colors==='string'?Object.fromEntries(colors.split(' ').map((x,i)=>[keys[i],x])):{...colors,gain:dark?'#69DCA5':'#177153'};
  return {id,name,dark,colors:palette,finish:id==='stealth'?'stealth':'flat'};
});
const hosColorFields = [['Background','bg'],['Cards','card'],['Primary accent','accent'],['Completion checks','success'],['Weekly gains','gain'],['Cardio','cardio'],['Timers & milestones','amber'],['Text','ink'],['Secondary text','muted'],['Borders','line']];
const appearanceQuery=typeof window.matchMedia==='function'?window.matchMedia('(prefers-color-scheme: dark)'):null;
const presetById=id=>hosFinishes.find(p=>p.id===id);
let appearancePreview=null;
function cleanColors(colors,dark) {
  const base=presetById(dark?'classic':'glacier').colors;
  return Object.fromEntries(hosColorFields.map(([,k])=>[k,typeof colors?.[k]==='string'&&/^#[a-f\d]{6}$/i.test(colors[k])?colors[k]:base[k]]));
}
function themeChoice(dark,colors,finish='flat',name='Custom',id='custom'){
  const palette=cleanColors(colors,dark);
  const exact=hosFinishes.find(p=>p.dark===dark&&Object.keys(p.colors).every(k=>p.colors[k].toLowerCase()===palette[k].toLowerCase()));
  if(exact&&id==='custom'&&name==='Custom')return clone(exact);
  return {id,name,dark,colors:palette,finish:dark&&finish==='stealth'?'stealth':'flat'};
}
function validThemeCopy(row){
  if(!row||typeof row.name!=='string'||!row.name.trim()||typeof row.dark!=='boolean'||!row.colors)return null;
  const builtin=presetById(row.id);
  return builtin?clone(builtin):themeChoice(row.dark,row.colors,row.finish,row.name.trim().slice(0,40),'custom');
}
function savedColors(){
  return Array.isArray(db.settings.savedThemes)?db.settings.savedThemes.map(validThemeCopy).filter(Boolean):[];
}
function themeSlot(dark){return dark?'nightTheme':'dayTheme'}
function selectedTheme(dark){
  const stored=validThemeCopy(db.settings[themeSlot(dark)]);
  if(stored&&stored.dark===dark)return stored;
  if(dark===!!db.settings.dark)return themeChoice(dark,db.settings.theme);
  return clone(presetById(dark?'classic':'glacier'));
}
function activeColors(){
  const dark=db.settings.themeMode==='auto'&&appearanceQuery?appearanceQuery.matches:!!db.settings.dark;
  return selectedTheme(dark);
}
function readableInk(hex){
  const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
  const l=rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
  return l>.179?(l>.201?'#090a0c':'#000000'):'#ffffff';
}
function setTheme(){
  const choice=appearancePreview||activeColors(),t=choice.colors,root=document.documentElement;
  for(const [k,v] of Object.entries(t))root.style.setProperty('--'+k,v);
  for(const k of ['accent','success','cardio'])root.style.setProperty('--'+k+'Text',readableInk(t[k]));
  root.style.setProperty('--theme-highlight',choice.id==='royal'?'#FDD023':t.success);
  root.style.colorScheme=choice.dark?'dark':'light';
  if(root.dataset){root.dataset.finish=choice.finish;root.dataset.preset=choice.id;root.dataset.scheme=choice.dark?'dark':'light'}
  document.querySelector('meta[name=theme-color]').content=t.bg;
}
function themeChip(p,action,key,checked=false){
  const t=p.colors;
  const accent2=p.id==='royal'?'#FDD023':t.success;
  return `<button type="button" class="theme-chip" data-action="${action}" data-value="${esc(key)}" aria-label="${esc(p.name)}" aria-pressed="${checked}" style="--chip-bg:${t.bg};--chip-card:${t.card};--chip-primary:${t.accent};--chip-second:${accent2};--chip-ink:${t.ink};--chip-border:${t.line}">
    <span class="theme-sample" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="theme-title">${esc(p.name)}</span>${checked?ic('checkcircle'):''}</button>`;
}
function appearanceCard() {
  const current=activeColors(),s=db.settings,auto=s.themeMode==='auto',on=auto?'auto':current.dark?'dark':'light';
  const choice=p=>themeChip(p,'themePreset',p.id,current.id===p.id);
  const group=dark=>hosFinishes.filter(p=>p.dark===dark).map(choice).join('');
  const saved=savedColors(),quick=[presetById('stealth'),presetById('royal')];
  return `<section class="card hos-appearance" id="appearance">
    <div class="row between"><h2>Appearance</h2><small class="chosen-theme">${esc(current.name)}</small></div>
    <div class="segment appearance-mode">${[['Light','light'],['Dark','dark'],['Auto','auto']].map(([label,id])=>`<button type="button" class="${on===id?'selected':''}" aria-pressed="${on===id}" data-action="themeMode" data-value="${id}">${label}</button>`).join('')}</div>
    ${auto?`<small>Following your device. Light uses ${esc(selectedTheme(false).name)}. Dark uses ${esc(selectedTheme(true).name)}.</small>`:''}
    <div class="theme-picker">
      <details class="all-themes"><summary>All themes <span>19</span>${ic('chevron')}</summary>
        <h3>Dark</h3><div class="theme-grid">${group(true)}</div>
        <h3>Light</h3><div class="theme-grid">${group(false)}</div>
      </details>
      <div class="theme-grid top-themes">${quick.map(choice).join('')}</div>
    </div>
    ${saved.length?`<details class="saved-themes"><summary>Saved themes (${saved.length})</summary><div class="theme-grid">${saved.map((p,i)=>themeChip(p,'useSavedTheme',i,p.name===current.name&&current.id==='custom')).join('')}</div></details>`:''}
    <div class="row between theme-tools">${btn('Customize colors','themeCustomize','','outline small')}${btn('Restore default','themeMode','reset','ghost small')}</div>
  </section>`;
}
function themeInput([label,k],t){
  return `<label class="row between"><span>${label}</span><span class="row"><small data-hex="${k}">${t[k].toUpperCase()}</small><input type="color" data-color="${k}" aria-label="${label}" value="${t[k]}"></span></label>`;
}
function openTheme(p,edit=false,savedIndex=-1){
  if(!p)return;
  appearancePreview=clone(p);
  setTheme();
  const t=p.colors;
  const a=weekStart(today()),b=shift(a,6);
  const logs=db.workouts.filter(w=>inRange(w.date,a,b));
  const total=logs.reduce((sum,w)=>sum+workoutStats(w).volume,0);
  const name=savedIndex>=0?p.name:'';
  showModal(`<div class="stack theme-preview">
    <div class="row between"><div><small>Theme preview</small><h2>${esc(p.name)}</h2></div>${btn('Cancel','cancelTheme','','small outline')}</div>
    <div class="sample-shell">
      <div class="sample-card">
        <div class="row between"><b>Weekly training</b><small>${shortDate(a)} – ${shortDate(b)}</small></div>
        <div class="weekly-volume"><small>External load volume</small><h1>${showLoad(total,0)} <span>${unit()}·reps</span></h1></div>
        <div class="row between"><small>Weekly gains</small><b class="gain-value">${ic('chart')} Increase</b></div>
      </div>
      <div class="row between preview-labels"><span>${ic('dumbbell')} Train</span><span>${ic('checkcircle')} Done</span><span>${ic('walk')} Cardio</span></div>
    </div>
    <details class="theme-edit" ${edit?'open':''}><summary>Customize colors</summary><div class="color-fields">${hosColorFields.map(f=>themeInput(f,t)).join('')}</div>
      <label class="field"><span>Save a copy as</span><input id="custom-name" autocomplete="off" maxlength="40" placeholder="Optional theme name" value="${esc(name)}"></label>
      <small>A name saves these colors to your collection.</small></details>
    ${db.settings.themeMode==='auto'&&appearanceQuery&&p.dark!==appearanceQuery.matches?'<small>Applying this theme switches off Auto so you can use it now.</small>':''}
    <small class="theme-warning" role="alert" hidden></small>
    ${btn('Apply theme','applyTheme','','primary full')}
    ${savedIndex>=0?btn('Remove saved theme','removeTheme',savedIndex,'ghost small'):''}
  </div>`);
  modal.scrollTop=0;
}
function themeError(msg){
  const el=$('.theme-warning');
  if(el){el.textContent=msg;el.hidden=false;el.scrollIntoView?.({block:'nearest'})}
}
function cancelAppearance(){
  if(appearancePreview){appearancePreview=null;setTheme()}
}
function commitAppearance(choice,auto=false,saved=null){
  const s=db.settings,old=clone(s);
  for(const dark of [true,false])s[themeSlot(dark)]=selectedTheme(dark);
  s[themeSlot(choice.dark)]=clone(choice);
  s.themeMode=auto?'auto':choice.dark?'dark':'light';
  s.dark=choice.dark;
  s.theme=clone(choice.colors);
  if(saved)s.savedThemes=saved;
  if(!save()){db.settings=old;if(appearancePreview)themeError('Could not save your theme. Check available storage.');return false}
  if(appearancePreview){appearancePreview=null;modal.close()}
  setTheme();
  updateAppearanceCard();
  return true;
}
function updateAppearanceCard(){
  const card=$('#appearance');
  if(tab==='Settings'&&card){
    const expanded=!!$('.all-themes')?.open,collection=!!$('.saved-themes')?.open;
    card.outerHTML=appearanceCard();
    if(expanded&&$('.all-themes'))$('.all-themes').open=true;
    if(collection&&$('.saved-themes'))$('.saved-themes').open=true;
  }
}
function themeAction(a,v){
  switch(a){
    case 'themePreset':openTheme(presetById(v));break;
    case 'themeCustomize':openTheme(activeColors(),true);break;
    case 'useSavedTheme':openTheme(savedColors()[+v],false,+v);break;
    case 'cancelTheme':cancelAppearance();modal.close();break;
    case 'themeMode':{
      const auto=v==='auto';
      const dark=auto?!!appearanceQuery?.matches:v==='dark';
      const p=v==='reset'?clone(presetById('glacier')):selectedTheme(dark);
      commitAppearance(p,auto);
      break;
    }
    case 'removeTheme':{
      const list=savedColors();
      if(list[+v]&&confirm('Remove this saved theme? Your active colors will stay the same.')){
        list.splice(+v,1);
        if(commitAppearance(activeColors(),db.settings.themeMode==='auto',list))toast('Saved theme removed');
      }
      break;
    }
    case 'applyTheme':{
      if(!appearancePreview)break;
      const choice=clone(appearancePreview),name=String($('#custom-name')?.value||'').trim().slice(0,40);
      let saved=null;
      if(name){
        const norm=name.toLowerCase();
        if(hosFinishes.some(p=>p.name.toLowerCase()===norm)){themeError('Choose a name different from the built-in themes.');break}
        saved=savedColors();
        const pos=saved.findIndex(p=>p.name.toLowerCase()===norm);
        choice.id='custom';choice.name=name;
        if(pos>=0){
          if(JSON.stringify(choice)!==JSON.stringify(saved[pos])&&!confirm('Replace the colors saved for '+name+'?'))break;
          saved[pos]=choice;
        }else saved.push(choice);
      }
      const auto=db.settings.themeMode==='auto'&&choice.dark===!!appearanceQuery?.matches;
      if(commitAppearance(choice,auto,saved))toast(choice.name+' applied');
      break;
    }
    default:return false;
  }
  return true;
}
function editThemeColor(el){
  const k=el.dataset.color,v=el.value;
  if(!appearancePreview||!hosColorFields.some(([,key])=>key===k)||!/^#[a-f\d]{6}$/i.test(v))return;
  appearancePreview.colors[k]=v;
  appearancePreview.id='custom';appearancePreview.name='Custom';
  const readout=$('[data-hex="'+k+'"]');
  if(readout)readout.textContent=v.toUpperCase();
  setTheme();
}
function appearanceChanged(){
  if(typeof db==='undefined'||db.settings.themeMode!=='auto'||appearancePreview)return;
  setTheme();updateAppearanceCard();
}
if(appearanceQuery?.addEventListener)appearanceQuery.addEventListener('change',appearanceChanged);
else appearanceQuery?.addListener?.(appearanceChanged);
