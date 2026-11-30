import fs from 'node:fs';
import path from 'node:path';
const [input, target='public'] = process.argv.slice(2);
if (!input) throw Error('Usage: node generate.mjs commands.json [public|private]');
const root=path.resolve(target), inputData=JSON.parse(fs.readFileSync(input,'utf8'));
const privateMode=target==='private';
const tiers={everyone:'Member',moderator:'Moderator',administrator:'Administrator',guild_owner:'Guild Owner',bot_owner:'Bot Owner',review:'Needs Review'};
const featureGroups={
'Twitch and streaming':['TwitchBridge','Streams','StreamRole','YouTube'],
'Moderation and safety':['Mod','Admin','Warnings','Mutes','Filter','BanCheck','BanSync','Cleanup','ClearChannel','Lock','Lockdown','ModNotes','ModRoles','Reports','ExtendedModLog','SlowMode','AutoTrigger','VerifyKick'],
'Economy and rewards':['Economy','Casino','Crates','Shop','LevelUp','NitroRole'],
'Games and social':['Pokemon','Marriage','Trivia','WordScramble','Snacktime','Quotes','SCP','Polls','Giveaways'],
'Roles and onboarding':['RoleTools','RoleUtils','RolesButtons','Onboarder','Welcome','AutoRoom','MemberCount','Birthday'],
'Messages and utilities':['AddEmbed','EmbedUtils','SimpleEmbed','Echo','Forward','DiscordEdit','DiscordModals','DropdownsTexts','Forms','CommandsButtons','UrlButtons','Tags','Sticky','Reminder','Schedular','Seen','General','Image','Audio','TextToSpeech','AnnounceDaily','Chatchart','ExportChannel','Tickets'],
'Bot administration':['Core','CogManagerUI','Downloader','Permissions','Botstatus','CommandExport','InteractiveHelp','AAA3A_utils','Check']};
const category=c=>Object.entries(featureGroups).find(([k,v])=>v.includes(c))?.[0]||'Other features';
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const safe=s=>String(s??'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\|/g,'\\|').replace(/\r?\n/g,' ');
const code=s=>'\x60'+String(s??'').replace(/\x60/g,'')+'\x60';
const write=(f,s)=>{let p=path.join(root,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const groups=new Map(), counts={}, excluded={};
for(const c of inputData.commands){
 const level=c.permissions?.minimum_declared_level;
 const verified=c.permissions?.classification==='declared_only' && level in tiers;
 const tier=(privateMode && level in tiers)||verified?level:'review';
 const reason=tier==='bot_owner'?'owner':!verified?'unverified':c.hidden||c.enabled===false?'hidden/disabled':c.platform!=='discord_prefix'?'non-prefix':null;
 if(!privateMode&&reason){excluded[reason]=(excluded[reason]||0)+1;continue}
 const cat=category(c.cog), key=tier+'|'+cat+'|'+(c.cog||'Uncategorized');
 if(!groups.has(key))groups.set(key,[]);
 groups.get(key).push(c);counts[tier]=(counts[tier]||0)+1;
}
let nav=[];
for(const [tier,label] of Object.entries(tiers)){
 const cats=[];
 for(const cat of [...Object.keys(featureGroups),'Other features']){
  const pages=[];
  for(const [key,records] of [...groups.entries()].sort()){
   const [t,f,cog]=key.split('|');if(t!==tier||f!==cat)continue;
   const file=slug(tier)+'/'+slug(cat)+'/'+slug(cog)+'.md';
   let body='# '+safe(cog)+'\n\n**Permission category:** '+label+' · '+safe(cat)+'\n\n';
   for(const c of records.sort((a,b)=>a.command.localeCompare(b.command))){
    const title=safe(c.command);
    body+='## '+title+'\n\n'+(safe(c.description)||'No description supplied by the command registry.')+'\n\n';
    body+='**Platform:** '+safe(c.platform)+' · **Declared tier:** '+safe(c.permissions?.minimum_declared_level||c.permissions?.configured_level||'Unknown')+'\n\n';
    body+='**Syntax:** '+code((c.platform==='discord_prefix'?'.':'')+(c.syntax||c.command))+'\n\n';
    if(c.aliases?.length)body+='**Aliases:** '+c.aliases.map(code).join(', ')+'\n\n';
    if(c.arguments?.length){body+='| Argument | Required | Type | Default | Description |\n| --- | --- | --- | --- | --- |\n';for(const a of c.arguments)body+='| '+code(a.name)+' | '+(a.required?'Yes':'No')+' | '+safe(a.annotation||a.type||a.converter||'Unknown')+' | '+safe(a.default==null?'—':JSON.stringify(a.default))+' | '+safe(a.description||'—')+' |\n';body+='\n';}
    if(privateMode){if(c.scope)body+='**Registration scope:** '+safe(c.scope)+'\n\n';body+='**Permission review:** '+safe(c.permissions?.classification||'Unknown')+'\n\n';for(const e of c.permissions?.evidence||[]){const p=[...(e.user_permissions||[]),...(e.default_member_permissions||[])];if(p.length)body+='- '+safe(e.name)+': '+p.map(code).join(', ')+'\n';}body+='\n';}
   }
   write('docs/'+file,body); pages.push({[cog]:file});
  }
  if(pages.length)cats.push({[cat]:pages});
 }
 if(cats.length)nav.push({[label+' commands']:cats});
}
write('docs/index.md','# Paimon documentation\n\nA searchable reference for Paimon, your multi-purpose Discord and Twitch companion.\n\n## Get started\n\nUse the sidebar to find commands by permission and feature. The default examples use the dot prefix. Your server may use another prefix.\n\n**Command syntax:** angle brackets indicate required arguments; square brackets indicate optional arguments.\n\n## Permissions\n\nMember → Moderator → Administrator → Guild Owner → Bot Owner. Declared tiers are not a guarantee of runtime access. Server rules and custom checks may apply.\n\n'+(privateMode?'This private reference includes owner and unverified entries. Do not publish it.':'This public reference omits owner-only, hidden, disabled, and unverified entries.')+'\n\n## Inventory\n\n'+Object.entries(counts).map(([k,v])=>'- '+tiers[k]+': '+v+' entries').join('\n')+'\n');
write('docs/reference.md','# Reference\n\n## Platforms\n\nDiscord prefix commands use a configured prefix. Slash commands use /; availability depends on synchronization. Dynamic tags and Twitch commands may need further review.\n\n## Permission notes\n\nDeclared privileges are not live authorization tests. Commands can be restricted by roles, server configuration, additional checks, or Discord permissions.\n\n## Help\n\nUse Paimon’s interactive help menu for in-server guidance.\n');
const config={site_name:'Paimon Documentation'+(privateMode?' (Private)':''),site_author:'LadyLeigh',site_description:'Command reference for Paimon',theme:{name:'material',palette:[{scheme:'default',primary:'deep purple',accent:'pink',toggle:{icon:'material/brightness-7',name:'Switch to dark mode'}},{scheme:'slate',primary:'deep purple',accent:'pink',toggle:{icon:'material/brightness-4',name:'Switch to light mode'}}],features:['navigation.sections','navigation.top','navigation.indexes','search.suggest','search.highlight','content.code.copy']},plugins:['search'],markdown_extensions:['tables','admonition','toc'],nav:[{Home:'index.md'},...nav,{Reference:'reference.md'}]};
write('mkdocs.yml',JSON.stringify(config,null,2));
write('inventory-summary.json',JSON.stringify({total:inputData.commands.length,counts,excluded},null,2));
console.log(JSON.stringify({target,counts,excluded,pages:groups.size}));


