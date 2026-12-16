'use strict';
const $ = id => document.getElementById(id);
function menu(open) {
  $('links').classList.toggle('open',open);
  $('menu').setAttribute('aria-expanded',String(open));
}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'));
$('links').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('links').classList.contains('open')) {menu(false);$('menu').focus();}
});

const screens=[
  ['migration','Choose the source and destination','Check the signed-in account and select the tenants that should receive a copy.','Contoso Lab selected as source and Northwind as destination'],
  ['profiles','Select configuration profiles','Compare platforms and setting counts before reviewing the proposed copies.','Two Windows profiles selected in the configuration list'],
  ['reports','Inspect the batch results','Filter failed actions and inspect the server message. The error in this example is fictional.','Report with one successful import and one example HTTP 400 error']
];
let slide=0;
const tabs=[...document.querySelectorAll('[data-slide]')];
function show(n){
  slide=(n+screens.length)%screens.length;
  const [file,title,description,alt]=screens[slide];
  $('shot').src='images/'+file+'.svg';
  $('shot').alt=alt;
  $('shotTitle').textContent=title;
  $('caption').textContent=description;
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===slide)));
}
tabs.forEach((b,i)=>b.onclick=()=>show(i));
$('prev').onclick=()=>show(slide-1);
$('next').onclick=()=>show(slide+1);
$('enlarge').onclick=()=>{
  $('large').src=$('shot').src;
  $('large').alt=$('shot').alt;
  $('viewer').showModal();
  $('large').parentElement.scrollTo(0,0);
};
$('close').onclick=()=>$('viewer').close();
$('viewer').onclick=e=>{if(e.target===$('viewer'))$('viewer').close();};

const objects=['Windows baseline','Company browser','Device inventory'];
let phase=0;
const checks=[...document.querySelectorAll('.picker input')];
function plan(step) {
  phase=step;
  const code=$('destination').value;
  $('target').textContent=code;
  const chosen=checks.filter(c=>c.checked).map(c=>Number(c.value));
  $('planTitle').textContent=['Review new names','Confirm the sample plan','Simulated results'][step];
  $('rows').replaceChildren();
  for(const i of chosen){
    const row=document.createElement('div'), label=document.createElement('span');
    row.className='planrow';
    row.textContent=code+' · '+objects[i]+(code==='LAB'?' (Copy)':'');
    label.textContent=['New copy','Unassigned',i===2?'Review':'Imported'][step];
    if(step===2 && i===2)label.className='warn';
    row.append(label);$('rows').append(row);
  }
  $('note').textContent=!chosen.length?'Select at least one object.':[
    'Assignments stay off. Changing the selection resets the plan.',
    chosen.length+' selected. Check the names above. This example assumes all dependencies are available.',
    chosen.includes(2)?'Example mismatch: the destination returned fewer inventory settings. Inspect the new object before retrying.':'The simulated names and settings match. No tenant was changed.'
  ][step];
  $('advance').disabled=!chosen.length;
  $('advance').textContent=['Review plan →','Simulate import →','Edit selection'][step];
}
checks.concat($('destination')).forEach(input=>input.onchange=()=>plan(0));
$('advance').onclick=()=>plan((phase+1)%3);
$('reset').onclick=()=>{checks.forEach(c=>c.checked=true);$('destination').selectedIndex=0;plan(0);};
plan(0);

const types=[
['Settings Catalog','Review individual settings and any reusable dependencies in the destination.','Stable'],
['Endpoint Security','Check the baseline template and platform before copying an endpoint security policy.','Stable'],
['Administrative Template','Custom ADMX-backed profiles depend on the correct definitions being available.','Stable'],
['Imported ADMX','Uses the ADMX import and recovery workflow. Renaming a file does not create a new ADMX identity.','Stable'],
['Legacy configuration profile','Check platform-specific values and any references to tenant resources.','Stable'],
['Reusable setting','Verify the reusable setting and its references before deploying related policies.','Stable'],
['App protection policy','App targeting depends on the platform and supported app identifiers. Group assignments stay off.','Stable'],
['Compliance policy','Include referenced scripts and notification templates in the same migration. Cross-tenant CC group references block creation.'],
['Compliance policy (V2)','Check nested settings and counts. Empty or incomplete settings are rejected.'],
['Compliance script','Check script content, version and execution context. Read-back may take time.'],
['Assignment filter','Copies the filter rule and platform without applying assignments.'],
['Autopilot deployment profile','Review the enrollment experience and language. Device associations are excluded.'],
['Enrollment Status Page','Default profiles are excluded. Selected apps need verified destination IDs across tenants.'],
['Enrollment restriction','Only supported platform and device-limit restrictions. Default profiles and priority ordering are excluded.'],
['Update policy / ring','Check Windows and iOS separately. Pause and rollback state are excluded.'],
['Feature update profile','Verify the target release and rollout options. Server-generated support dates are excluded.'],
['Quality update profile','Review expedited update settings and restart timing.'],
['Quality update policy','Compare the configured update options, including hotpatch where available.'],
['Driver update profile','Check approval mode. Device inventory and individual driver approvals are excluded.'],
['Inventory policy','Verify the number of settings and all pages of results.'],
['BIOS / hardware configuration','Requires file name and content. Check the OEM format before use.'],
['App configuration (device)','OEMConfig is excluded. Cross-tenant app references require a verified mapping or a unique exact app identity.'],
['App configuration (managed app)','Selected public iOS and Android apps can use their platform identifiers. Other bindings may require the same tenant.'],
['Policy set','Only supported item types with verified references can move between tenants. Check final processing in Intune.'],
['Scope tag','Custom tags only. Creating a tag does not automatically apply it to other objects.'],
['Notification template','Check each localized message and the default language.'],
['Intune branding profile','Custom profiles only. Check logos, images and colors in the destination.'],
['Terms and conditions','Check title, body, acceptance message and language. Acceptance history stays in the source.'],
['Device category','Copies category details without changing device associations.'],
['RBAC role definition','Custom role definitions only. Role assignments, members and built-in roles are excluded.']
];
let filter='All', expanded=false;
const filters=[...document.querySelectorAll('.filters button')];
function render(){
  const query=$('query').value.toLowerCase().trim();
  const matches=types.filter(([title,desc,level='Preview'])=>
    (filter==='All'||level===filter) && (title+' '+desc).toLowerCase().includes(query));
  const shown=expanded||query||filter!=='All'?matches:matches.slice(0,8);
  $('matrix').replaceChildren();
  for (const [title,desc,level='Preview'] of shown) {
    const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p'),tag=document.createElement('span');
    s.textContent=title;tag.className='tag '+level.toLowerCase();tag.textContent=level;
    p.textContent=desc;s.append(tag);d.append(s,p);$('matrix').append(d);
  }
  $('count').textContent=matches.length?'Showing '+shown.length+' of '+matches.length+' types':'No matches. Try another term or select All.';
  $('more').hidden=!!query||filter!=='All';
  $('more').textContent=expanded?'Show fewer types ↑':'Show all 30 types ↓';
}
filters.forEach(b=>b.onclick=()=>{
  filter=b.textContent;expanded=false;
  filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();
});
$('query').oninput=()=>{expanded=false;render();};
$('more').onclick=()=>{
  expanded=!expanded;render();
  if(!expanded)$('features').scrollIntoView();
  else $('matrix').children[8].querySelector('summary').focus();
};
render();
