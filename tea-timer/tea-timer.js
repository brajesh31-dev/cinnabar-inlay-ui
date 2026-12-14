const tag="inlay-tea-timer";
const ticks=Array.from({length:48},(_,i)=>`<path d="M145 27v${i%4===0?8:4}" transform="rotate(${i*7.5} 145 116)" opacity="${i%4===0?.9:.37}"/>`).join("");
const rays=Array.from({length:13},(_,i)=>`<path d="M${112+i*5.5} 76Q145 ${77+i/5} ${105+i*6.4} 148" fill="none" stroke="#4a2c33" stroke-opacity=".5" stroke-width=".72"/>`).join("");
const seconds=(value)=>Math.max(1,Math.min(900,Math.round(value)));
const time=(ms)=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};

export class TeaTimer extends HTMLElement{
  static observedAttributes=["duration"];
  #duration=180; #left=180000; #deadline=0; #tick=0; #state="ready";
  #panel; #field; #start; #reset; #readout; #announcer; #arc;
  constructor(){
    super();
    const root=this.attachShadow({mode:"open"});
    root.innerHTML=`<style>
      :host{display:block;color:#f5e8ca;font:15px/1.4 system-ui,sans-serif}
      section{overflow:hidden;border:1px solid #96685a;border-radius:1rem;background:linear-gradient(145deg,#4f3034,#2c2028);box-shadow:0 1rem 2.5rem #26070c21}
      .body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:clamp(.4rem,3vw,1rem);padding:clamp(.7rem,4vw,1.25rem)}
      .body svg{width:100%;height:auto;max-height:285px;display:block}
      .controls{min-width:0}.kicker{color:#e3b795;font:700 .72rem ui-monospace,monospace;letter-spacing:.12em}
      output{display:block;margin:.19rem 0 .6rem;font:500 clamp(2.8rem,9vw,4.8rem)/.95 Georgia,serif;font-variant-numeric:tabular-nums}
      label{display:block;font-weight:650}
      .settings,.actions{display:flex;align-items:center;gap:.4rem .55rem;flex-wrap:wrap}
      .settings span{color:#e8cab0}
      input{box-sizing:border-box;width:5rem;min-height:44px;min-width:0;color:#ffe5bf;background:#2b1b24;border:1px solid #b58164;border-radius:.35rem;padding:.25rem .42rem;font:inherit}
      input:disabled{opacity:.65}
      button{min-height:44px;padding:.3rem .75rem;color:#fadcb5;background:#563135;border:1px solid #b9846f;border-radius:.42rem;font:650 .94rem system-ui,sans-serif;cursor:pointer}
      button:focus-visible,input:focus-visible{outline:2px solid #fff0bc;outline-offset:3px}
      .actions{margin-top:.7rem}
      .hint{color:#dec0a6;font-size:.8rem;margin:.62rem 0 0}
      .arc{transition:stroke-dasharray 250ms linear}.ember{opacity:var(--fire,1);transition:opacity 290ms linear}
      .done-mark{opacity:0;transform:scale(.82);transform-origin:center;transition:opacity 230ms ease,transform 290ms cubic-bezier(.22,1.24,.32,1)}
      [data-state=done] .done-mark{transform:scale(1);opacity:1}
      .visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
      @media(max-width:31rem){.body{grid-template-columns:1fr}.body svg{max-height:206px}.controls{padding:0 .4rem .35rem}}
      @media(prefers-reduced-motion:reduce){.arc,.ember,.done-mark{transition:none}}
    </style><section data-state="ready"><div class="body"><svg viewBox="0 0 290 230" aria-hidden="true">
      <defs>
        <radialGradient id="porcelain"><stop stop-color="#e1bc9b"/><stop offset=".6" stop-color="#b78a77"/><stop offset="1" stop-color="#794d51"/></radialGradient>
        <radialGradient id="gold"><stop stop-color="#fef0bb"/><stop offset=".4" stop-color="#f5b775"/><stop offset=".75" stop-color="#a55d61"/><stop offset="1" stop-color="#6a3948" stop-opacity=".15"/></radialGradient>
        <linearGradient id="trim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c88f75"/><stop offset=".48" stop-color="#753e4e"/><stop offset=".84" stop-color="#a46362"/><stop offset="1" stop-color="#3d2232"/></linearGradient>
      </defs>
      <path d="M40 45L70 24H221L252 46V179L221 207H67L39 180Z" fill="#261c24" stroke="#b78a72" stroke-width="1.5"/>
      <path d="M48 50L74 32H217L245 50V177L216 198H75L47 177Z" fill="url(#trim)" stroke="#dca386" stroke-opacity=".67"/>
      <circle cx="145" cy="116" r="94" fill="#4f3036" stroke="#e5b992" stroke-width="1.2"/>
      <circle cx="145" cy="116" r="80" fill="url(#porcelain)" stroke="#2c2028" stroke-width="5"/>
      <g stroke="#f2d5aa">${ticks}</g>
      <circle cx="145" cy="116" r="72" fill="#6b494a" stroke="#f3c97f" stroke-opacity=".54" stroke-width="1"/>
      <circle class="arc" cx="145" cy="116" r="74" pathLength="100" transform="rotate(-90 145 116)" fill="none" stroke="#ffe3ac" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="100 100"/>
      <circle cx="145" cy="117" r="64" fill="url(#gold)" class="ember"/>
      <path d="M118 75Q122 62 135 62H155Q168 62 172 75M110 76H180 M119 149H171" fill="none" stroke="#3e2a35" stroke-width="4"/>
      <path d="M116 77Q101 90 107 130Q109 145 121 149H169Q181 144 183 127Q186 89 175 77Z" fill="#db9a78" fill-opacity=".58" stroke="#f5ce9b" stroke-width="1.4"/>
      ${rays}
      <path d="M133 150L129 160H161L157 150M136 162L133 176M153 162L157 176" fill="none" stroke="#432d38" stroke-width="3.2"/>
      <g class="done-mark"><circle cx="145" cy="111" r="25" fill="#402b38" stroke="#f3d39f" stroke-width="1.65"/><path d="M135 111L142 117L155 104" fill="none" stroke="#ffe7ba" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g fill="#392833" stroke="#d1a180" stroke-width=".9"><circle cx="63" cy="54" r="3"/><circle cx="227" cy="54" r="3"/><circle cx="63" cy="177" r="3"/><circle cx="227" cy="177" r="3"/></g>
      <text x="145" y="223" text-anchor="middle" fill="#f1cba8" font-family="monospace" font-size="9" letter-spacing="2">TIME / THERMAL STUDY</text></svg>
      <div class="controls"><span class="kicker">TEA TIMER</span><output role="timer" aria-live="off" aria-label="Time remaining">3:00</output>
      <label for="duration">Steep for</label><div class="settings"><input id="duration" type="number" min="1" max="900" step="1" value="180" aria-describedby="timer-units"><span id="timer-units">seconds (1–900)</span></div>
      <div class="actions"><button type="button" class="run">Start</button><button type="button" class="reset">Reset</button></div>
      <p class="hint">The lit arc shows how much time is left. The timer stays within this page.</p><span class="visually-hidden status" role="status"></span></div>
    </div></section>`;
    this.#panel=root.querySelector("section");
    this.#field=root.querySelector("input");
    this.#start=root.querySelector(".run");
    this.#reset=root.querySelector(".reset");
    this.#arc=root.querySelector(".arc");
    this.#readout=root.querySelector("output");
    this.#announcer=root.querySelector(".status");
    this.#start.addEventListener("click",()=>this.#state==="running"?this.pause():this.start());
    this.#reset.addEventListener("click",()=>this.reset());
    this.#field.addEventListener("change",()=>{
      if(Number.isFinite(this.#field.valueAsNumber))this.duration=this.#field.valueAsNumber;
      else this.#field.value=String(this.#duration);
    });
  }
  connectedCallback(){if(this.#state==="running"&&!this.#tick)this.#step();else this.#render();}
  disconnectedCallback(){
    if(this.#state==="running"){this.#left=this.remaining;this.#state=this.#left>0?"paused":"done";}
    clearTimeout(this.#tick);this.#tick=0;
  }
  attributeChangedCallback(){
    const n=Number(this.getAttribute("duration")??180);
    if(!Number.isFinite(n))return;
    this.#duration=seconds(n);
    this.#resetInternal(false);
  }
  get duration(){return this.#duration;}
  set duration(n){
    const candidate=Number(n);
    if(Number.isFinite(candidate))this.setAttribute("duration",String(seconds(candidate)));
  }
  get state(){return this.#state;}
  get remaining(){return this.#state==="running"?Math.max(0,this.#deadline-performance.now()):this.#left;}
  start(){
    if(this.#state==="running")return;
    if(this.#state==="done")this.#left=this.#duration*1000;
    this.#deadline=performance.now()+this.#left;
    this.#state="running";
    this.#announce("Timer started.");
    this.#step();
  }
  pause(){
    if(this.#state!=="running")return;
    this.#left=this.remaining;
    clearTimeout(this.#tick);this.#tick=0;
    if(this.#left===0){this.#state="done";this.#announce("Time is up.");}
    else{this.#state="paused";this.#announce("Timer paused.");}
    this.#render();
  }
  reset(){this.#resetInternal(true);}
  #resetInternal(announce){
    clearTimeout(this.#tick);this.#tick=0;
    this.#state="ready";this.#left=this.#duration*1000;
    this.#render();
    if(announce)this.#announce("Timer reset.");
  }
  #step(){
    this.#left=this.remaining;
    if(this.#left<=0){
      this.#state="done";this.#tick=0;this.#announce("Time is up.");
    }else if(this.isConnected){
      this.#tick=setTimeout(()=>this.#step(),Math.min(this.#left,240));
    }
    this.#render();
  }
  #announce(text){
    this.#announcer.textContent=text;
    this.dispatchEvent(new CustomEvent("inlay-timer",{detail:{state:this.#state},bubbles:true,composed:true}));
  }
  #render(){
    const ratio=this.#left/(this.#duration*1000);
    this.#panel.dataset.state=this.#state;
    this.#panel.style.setProperty("--fire",String(.16+.84*ratio));
    this.#arc.style.strokeDasharray=`${ratio*100} 100`;
    if(this.#readout.value!==time(this.#left))this.#readout.value=time(this.#left);
    this.#field.value=String(this.#duration);
    this.#field.disabled=this.#state==="running";
    this.#start.textContent=this.#state==="running"?"Pause":this.#state==="paused"?"Resume":this.#state==="done"?"Start again":"Start";
  }
}
if(!customElements.get(tag))customElements.define(tag,TeaTimer);
