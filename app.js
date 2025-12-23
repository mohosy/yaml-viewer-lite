const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="y">name: dev\nrole: engineer\nactive: true\nscore: 42</textarea><button id="parse">Parse</button>';
function cast(v){if(v==='true')return true;if(v==='false')return false;if(!Number.isNaN(Number(v)))return Number(v);return v;}
function parse(){const text=document.getElementById('y').value;const obj={};for(const line of text.split('\n')){if(!line.trim()||line.trim().startsWith('#'))continue;const i=line.indexOf(':');if(i<0)continue;const k=line.slice(0,i).trim();const v=line.slice(i+1).trim();obj[k]=cast(v);}out.textContent=JSON.stringify(obj,null,2);}ui.onclick=e=>{if(e.target.id==='parse')parse()};parse();
