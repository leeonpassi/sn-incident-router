import {html,css} from 'lit'
import {AIUXElement} from '@servicenow/aiux/aiux-components-core'
class Workspace extends AIUXElement{
 static properties={items:{state:true},call:{state:true},review:{state:true},busy:{state:true},error:{state:true},filter:{state:true}}
 static styles=css`
 :host{display:block;min-height:100vh;background:#edf3f7;color:#112f43;font:16px/1.5 system-ui;--brand:#004e75}
 *{box-sizing:border-box}main{max-width:1400px;margin:auto;padding:clamp(18px,4vw,64px)}
 h1{font-size:clamp(27px,3.8vw,52px);letter-spacing:-.04em;margin:12px 0;line-height:1.12}
 h2{font-size:24px;line-height:1.25}h3,p{margin:10px 0}small{font-weight:650;letter-spacing:.04em}
 article,aside,section{padding:22px;border:1px solid #1c405328;background:white;color:#162f40;border-radius:16px;overflow-wrap:anywhere;min-width:0}
 header{margin-bottom:26px}button,input{font:inherit;padding:12px 16px;color:inherit;border-radius:9px;background:white;border:1px solid #81959e;cursor:pointer;text-align:left}
 button:disabled{opacity:.55;cursor:progress}button:hover,button:focus-visible{outline:3px solid #3d9eb2}
 .primary,button[aria-pressed=true]{background:var(--brand);color:#fff;border-color:transparent}
 nav{display:flex;gap:8px;overflow:auto;padding:5px}nav button{flex-shrink:0;color:#1f3344}
 aside{margin-top:18px;border-left:6px solid var(--brand)}aside p{white-space:pre-wrap}
 .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:16px}
 .split{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}.stack{display:grid;gap:10px}.stack button{width:100%;color:#153449}
 .stack button[aria-pressed=true]{color:white}
 dl{margin:0}dt{font-size:14px;font-weight:bold;opacity:.8}dd{margin:3px 0 16px}
 a{color:var(--brand)}.badge{display:inline-block;border-radius:16px;padding:4px 10px;background:#e3f0f4;color:#1b4656;font-size:14px}
 [role=alert]{background:#ffebcf;color:#712900;padding:10px}.peer{display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding:10px}.stack{max-height:68vh;overflow:auto}
 @media(max-width:760px){.split{grid-template-columns:1fr}main{padding:16px}.stack{max-height:260px;overflow:auto}}
 `
 async api(action,id){
  const r=await fetch('/api/x_snc_ai_incident/workflow/case',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-UserToken':window.g_ck},body:JSON.stringify({action,id})})
  if(!r.ok)throw Error('Unable to complete this step. Check access and agent execution history.')
  return (await r.json()).result
 }
 async firstUpdated(){try{this.items=(await this.api('list')).items;this.call=this.items[0]}catch(e){this.error=e.message}}
 async run(){
  this.busy=true;this.error=''
  try{
   if(!this.review)this.review=await this.api('start',this.call.id)
   for(let i=0;i<120;i++){
    const res=await this.api('read',this.review.id)
    this.review={...this.review,...res}
    if(res.briefing)return
    await new Promise(done=>setTimeout(done,4000))
   }
   this.error='Still waiting for a verified agent response. Check again shortly.'
  }catch(e){this.error=e.message}finally{this.busy=false}
 }

 choose(x){if(!this.busy){this.call=x;this.review=null;this.error=''}}
 async accept(){try{this.review=await this.api('accept',this.review.id)}catch(e){this.error=e.message}}
 render(){
  const c=this.call,r=this.review,items=this.items||[]
  const tabs=html`<nav aria-label="Choose record">${items.map(x=>html`<button ?disabled=${this.busy} aria-pressed=${x===c} @click=${()=>this.choose(x)}>${x.label}</button>`)}</nav>`
  const facts=fs=>html`<dl>${fs.map(f=>html`<dt>${f.name}</dt><dd>${f.value}</dd>`)}</dl>`
  const source=c?html`<a href=${'/incident.do?sys_id='+c.id}>Open ${c.label} ↗</a>`:''
  const assist=html`<aside aria-live="polite"><small>NOW ASSIST</small><h3>Dispatch recommendation</h3>${r?.briefing?html`<p>${r.briefing}</p>${r.state==='Accepted'?'Saved in your review history':html`<button class="primary" @click=${this.accept}>Keep routing note</button>`}`:html`<button class="primary" ?disabled=${this.busy} @click=${this.run}>${this.busy?'Agent is checking evidence…':r?'Check progress':'Suggest a destination'}</button>`}</aside>`
  return html`<main><header><small>Dispatch lead</small><h1>Where should this go?</h1><p>Compare current ownership with the teams that resolved similar incidents.</p></header>${this.error?html`<p role="alert">${this.error}</p>`:''}
  ${!c?html`<p>${this.items?'No accessible records. Check source access or return when work arrives.':'Opening your workspace…'}</p>`:html`
<div class="split"><div class="stack">${items.map(x=>html`<button aria-pressed=${x===c} @click=${()=>this.choose(x)}><b>${x.label} · ${x.facts[0].value}</b><br>${x.title}</button>`)}</div>
<article>${source}<h2>${c.facts[1].value} → ?</h2><p>${c.facts[2].value} · recent resolutions</p>${c.facts.slice(3).map(f=>html`<p class="peer">${f.name} <b>${f.value}</b></p>`)}${assist}</article></div>`}</main>`
 }
}
customElements.define('live-review',Workspace)
