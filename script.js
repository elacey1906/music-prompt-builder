'use strict';
const $=id=>document.getElementById(id);
const library={
Genres:['Drill','Trap','Rap','R&B','Neo-soul','Jazz','Blues','Trap soul','Cinematic drill'],
Regions:['Houston','Memphis','West Coast','Atlanta','Chicago','New York'],
Mood:['Dark','Mysterious','Ominous','Cinematic','Soulful','Melancholic','Futuristic'],
Key:['Minor key','Major key'],
Instruments:['Muted trumpet','Breathy saxophone','Electric piano','Acoustic guitar','Bells','Violin','Harp','Futuristic synths','Laser FX','Horns','Strings'],
Drums:['Deep 808 bass','Gritty kicks','Rattling hi-hats','Crunchy snares','Tambourine','Shaker','Congas'],
Vocals:['Female R&B vocals','Male R&B vocals','Soulful vocals','Instrumental'],
Effects:['Chopped and screwed','Pitch-down filtering','Low-pass filtered sections','Vocal chops','Reverb','Echo','Muted melodies','Vocal drags']};
const presets={
'Midnight Chops':{tempo:125,Genres:['R&B','Drill'],Regions:['Houston'],Mood:['Dark','Mysterious'],Key:['Minor key'],Instruments:['Muted trumpet','Electric piano','Bells'],Drums:['Deep 808 bass','Crunchy snares'],Vocals:['Female R&B vocals'],Effects:['Chopped and screwed','Vocal chops','Low-pass filtered sections']},
'Southern Shadows':{tempo:135,Genres:['Blues','Trap','Rap'],Regions:['Memphis','Houston'],Mood:['Ominous','Soulful'],Key:['Minor key'],Instruments:['Acoustic guitar','Breathy saxophone'],Drums:['Deep 808 bass','Gritty kicks','Rattling hi-hats'],Vocals:['Male R&B vocals'],Effects:['Pitch-down filtering','Chopped and screwed','Echo']}};
for(const [group,values] of Object.entries(library)){const field=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=group;field.append(legend);const grid=document.createElement('div');grid.className='choices';for(const value of values){const label=document.createElement('label');const input=document.createElement('input');input.type=['Key','Vocals'].includes(group)?'radio':'checkbox';input.name=group;input.value=value;label.append(input,document.createTextNode(' '+value));grid.append(label);}field.append(grid);$('fields').append(field);}
function apply(p){for(const input of $('fields').querySelectorAll('input'))input.checked=(p[input.name]||[]).includes(input.value);$('tempo').value=p.tempo;$('tempoValue').value=p.tempo;generate();}
function generate(){const parts=[];for(const group of Object.keys(library)){const selected=[...$('fields').querySelectorAll('input:checked')].filter(i=>i.name===group).map(i=>i.value);if(selected.length)parts.push(group==='Regions'?selected.join(' / ')+' influence':selected.join(', '));if(group==='Genres')parts.push($('tempo').value+' BPM');}const extra=$('extra').value.trim();if(extra)parts.push(extra);$('prompt').value=parts.join(', ')+'.';$('status').textContent='Prompt generated.';}
$('generate').onclick=generate;$('tempo').oninput=()=>{$('tempoValue').value=$('tempo').value;$('preset').value='';};$('fields').onchange=()=>{$('preset').value='';};$('preset').onchange=()=>{if(presets[$('preset').value])apply(presets[$('preset').value]);};
$('random').onclick=()=>{const p={tempo:100+Math.floor(Math.random()*51)};for(const [group,values] of Object.entries(library)){const pool=[...values];const count=['Key','Vocals','Regions'].includes(group)?1:group==='Instruments'||group==='Drums'?3:2;p[group]=[];for(let i=0;i<count;i++)p[group].push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);}if(p.Vocals.includes('Instrumental'))p.Effects=p.Effects.filter(x=>!['Vocal chops','Vocal drags'].includes(x));$('preset').value='';apply(p);};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('prompt').value);$('status').textContent='Copied.';}catch{$('prompt').focus();$('prompt').select();$('status').textContent='Select and copy the highlighted prompt manually.';}};
$('preset').value='Midnight Chops';apply(presets['Midnight Chops']);