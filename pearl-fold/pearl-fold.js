const tag = "inlay-pearl-fold";
const grain = Array.from({length:22},(_,i)=>{
  const y=64+i*7;
  return `<path d="M98 ${y} C141 ${y-8},198 ${y+10},265 ${y-2}" opacity="${i%5===0?.32:.15}"/>`;
}).join("");
const specks = Array.from({length:32},(_,i)=>{
  const x=93+(i*87)%530,y=48+(i*43)%181;
  return `<circle cx="${x}" cy="${y}" r="${i%9===0?1.25:.52}" opacity="${i%4===0?.55:.25}"/>`;
}).join("");
const twig=`<path d="M119 211C146 182 186 136 244 138 C207 124 162 104 137 77M158 170Q120 164 106 144M182 150Q185 112 209 96 M217 141Q218 126 244 111" fill="none" stroke="url(#shell)" stroke-width="1.55"/>
 <path d="M137 77Q148 67 162 73 Q150 80 137 77ZM148 90Q132 95 118 84 Q133 84 148 90ZM161 98Q172 88 194 91 Q177 101 161 98ZM172 106Q155 112 144 107 Q159 100 172 106ZM211 97Q214 83 227 82 Q225 93 211 97ZM197 114Q177 117 179 101 Q192 102 197 114ZM241 114Q242 100 256 99 Q255 112 241 114ZM152 170Q155 153 173 150 Q163 166 152 170ZM118 149Q115 132 100 128 Q104 144 118 149ZM147 165Q131 174 116 165 Q131 163 147 165ZM119 211Q122 190 140 185 Q133 204 119 211Z" fill="url(#shell)" stroke="#fff1c5" stroke-width=".45"/>`;

export class PearlFold extends HTMLElement {
  static observedAttributes=["open"];
  #details;
  constructor(){
    super();
    const root=this.attachShadow({mode:"open"});
    root.innerHTML=`<style>
      :host{display:block;color:#f8e8d4;font:15px/1.5 system-ui,sans-serif;min-width:0}
      details{overflow:hidden;background:#28181c;border:1px solid #7d5247;border-radius:1rem;box-shadow:0 1rem 3rem #26070c28}
      summary{display:block;cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}
      summary:focus-visible{outline:2px solid #fff3c4;outline-offset:-6px;border-radius:1rem}
      .illustration{background:#33191b;padding:.15rem .25rem 0;box-shadow:0 1px #a6714d70;display:block}
      svg{display:block;width:100%;height:auto;max-height:400px}
      .side,.latch,.glint,.flower{transform-box:view-box;transform-origin:360px 145px}
      .side{transition:transform 445ms cubic-bezier(.25,.68,.25,1) 0ms}
      .latch{transition:transform 215ms cubic-bezier(.25,.8,.22,1) 360ms}
      .flower{opacity:0;transform:scale(.92);transition:opacity 200ms ease-in,transform 200ms ease-in}
      .glint{opacity:0;transform:translateX(-111px);transition:opacity 190ms ease-in,transform 400ms ease-in}
      details[open] .left{transform:translateX(-149px);transition-delay:105ms}
      details[open] .right{transform:translateX(149px);transition-delay:128ms}
      details[open] .latch{transform:rotate(-74deg);transition-delay:0ms}
      details[open] .flower{opacity:1;transform:scale(1);transition-duration:350ms;transition-delay:320ms}
      details[open] .glint{opacity:.76;transform:translateX(0);transition-duration:325ms,480ms;transition-delay:347ms}
      .bar{display:flex;flex-wrap:wrap;gap:.45rem 1rem;align-items:center;justify-content:space-between;padding:1rem clamp(.85rem,4vw,1.5rem);min-height:44px;background:linear-gradient(95deg,#3c2122,#2b1a20);box-sizing:border-box}
      .label{font:600 1.22rem Georgia,serif}.state{color:#ead0a8;font:700 .68rem/1.35 ui-monospace,monospace;letter-spacing:.11em}
      .state::after{content:"LIFT THE LATCH  +"}details[open] .state::after{content:"CLOSE THE FOLD  −"}
      .content{padding:.75rem clamp(.85rem,4vw,1.5rem) 1.15rem;color:#efdbbc}
      details[open] .content{animation:reveal 300ms 160ms backwards}
      .content ::slotted(*){max-width:62ch}
      @keyframes reveal{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}
      @media(prefers-reduced-motion:reduce){.side,.latch,.flower,.glint{transition:none!important}details[open] .content{animation:none}}
    </style><details><summary><span class="illustration"><svg viewBox="0 0 720 288" role="presentation" aria-hidden="true">
    <defs>
      <linearGradient id="night" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#231214"/><stop offset=".49" stop-color="#462326"/><stop offset="1" stop-color="#23161a"/></linearGradient>
      <radialGradient id="lamp" cx=".34" cy=".15" r=".78"><stop stop-color="#ee9863" stop-opacity=".47"/><stop offset=".64" stop-color="#c95337" stop-opacity=".07"/><stop offset="1" stop-color="#c95337" stop-opacity="0"/></radialGradient>
      <linearGradient id="iron" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#b26c47"/><stop offset=".25" stop-color="#684038"/><stop offset=".68" stop-color="#45262b"/><stop offset="1" stop-color="#9b653a"/></linearGradient>
      <linearGradient id="lacquer" x1="0" y1="0" x2="1" y2=".9"><stop stop-color="#964133"/><stop offset=".4" stop-color="#6c2728"/><stop offset=".7" stop-color="#531f27"/><stop offset="1" stop-color="#331922"/></linearGradient>
      <linearGradient id="shell" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#e6b88f"/><stop offset=".23" stop-color="#fff2c9"/><stop offset=".43" stop-color="#e9dac2"/><stop offset=".64" stop-color="#b9ccba"/><stop offset=".82" stop-color="#f0c8b5"/><stop offset="1" stop-color="#cfab85"/></linearGradient>
      <radialGradient id="under"><stop stop-color="#743e3e"/><stop offset=".63" stop-color="#452837"/><stop offset="1" stop-color="#271b24"/></radialGradient>
      <linearGradient id="gleam" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe6b4" stop-opacity="0"/><stop offset=".51" stop-color="#ffe6b4" stop-opacity=".24"/><stop offset="1" stop-color="#ffe6b4" stop-opacity="0"/></linearGradient>
      <clipPath id="window"><path d="M94 43H626L645 61V221L625 242H94L75 221V62Z"/></clipPath>
      <filter id="shade" x="-35%" y="-50%" width="170%" height="210%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <path fill="url(#night)" d="M0 0H720V288H0Z"/><path fill="url(#lamp)" d="M0 0H720V288H0Z"/>
    <ellipse cx="360" cy="242" rx="305" ry="17" fill="#140b11" opacity=".66" filter="url(#shade)"/>
    <path d="M86 28H635L662 56V226L633 253H87L59 226V56Z" fill="#25151a" stroke="#805849" stroke-width="2"/>
    <path d="M89 34H630L654 58V224L630 247H90L66 224V58Z" fill="url(#iron)" stroke="#b77c52" stroke-opacity=".74" stroke-width="1.5"/>
    <path d="M94 43H626L645 61V221L625 242H94L75 221V62Z" fill="url(#under)" stroke="#25141a" stroke-width="6"/>
    <g clip-path="url(#window)">
      <g fill="#f1c398" stroke="none">${specks}</g>
      <g class="flower">
        <ellipse cx="360" cy="148" rx="88" ry="76" fill="#a96465" opacity=".16" filter="url(#shade)"/>
        <path d="M360 169 C327 166 311 146 316 129 C331 130 344 138 360 154 C351 126 354 112 360 100 C369 115 373 134 360 154 C375 143 390 131 407 129 C409 146 392 167 360 169Z" fill="url(#shell)" stroke="#f9ddb7" stroke-width=".8"/>
        <path d="M360 171V195 Q332 193 324 179 Q343 178 360 187 Q377 178 396 179 Q387 194 360 195 M322 143Q339 145 355 162 M397 141Q377 149 366 161" fill="none" stroke="#f0d3a7" stroke-width="1.05"/>
        <path d="M317 103h11m-5.5-5.5v11 M393 101h10m-5-5v10 M307 175h8m-4-4v8 M404 178h7m-3.5-3.5v7" fill="none" stroke="#ffe4b4" stroke-opacity=".72"/>
        <ellipse cx="360" cy="201" rx="41" ry="4" fill="#ffe3b8" opacity=".17"/>
      </g>
      <path class="glint" d="M351 41H392L460 245H400Z" fill="url(#gleam)"/>
      <g class="side left"><path d="M78 44H339L357 64V219L339 241H78Z" fill="url(#lacquer)" stroke="#180f15" stroke-width="6"/>
        <path d="M88 54H332L346 69V215L332 231H88Z" fill="none" stroke="#f3ad7c" stroke-opacity=".49" stroke-width="1.2"/>
        <g stroke="#e9997b">${grain}</g>
        <path d="M100 67H319L331 78V205L319 218H100Z" fill="none" stroke="#da9271" stroke-opacity=".4" stroke-width=".7"/>${twig}
        <path d="M327 107H345V179H327L322 173V114Z" fill="#461f26" stroke="#e3a573" stroke-opacity=".57"/><path d="M329 116V170" stroke="#e9b57d" stroke-opacity=".63" stroke-width="1.4"/></g>
      <g class="side right"><g transform="translate(720 0) scale(-1 1)"><path d="M78 44H339L357 64V219L339 241H78Z" fill="url(#lacquer)" stroke="#180f15" stroke-width="6"/>
        <path d="M88 54H332L346 69V215L332 231H88Z" fill="none" stroke="#f3ad7c" stroke-opacity=".49" stroke-width="1.2"/>
        <g stroke="#e9997b">${grain}</g><path d="M100 67H319L331 78V205L319 218H100Z" fill="none" stroke="#da9271" stroke-opacity=".4" stroke-width=".7"/>${twig}
        <path d="M327 107H345V179H327L322 173V114Z" fill="#461f26" stroke="#e3a573" stroke-opacity=".57"/><path d="M329 116V170" stroke="#e9b57d" stroke-opacity=".63" stroke-width="1.4"/></g></g>
    </g>
    <path d="M95 44H624L644 62V221L624 241H95L76 221V62Z" fill="none" stroke="#ddb18a" stroke-opacity=".64" stroke-width="1.1"/>
    <g class="latch"><path d="M328 137H390L399 145L390 154H329L321 146Z" fill="#6d4140" stroke="#25161b" stroke-width="3"/>
    <path d="M330 139H389L395 145L388 151H331L325 145Z" fill="url(#shell)" stroke="#d6a477" stroke-width="1.3"/><circle cx="360" cy="145" r="5.5" fill="#69463e" stroke="#e9b98d" stroke-width="1.1"/></g>
    <g fill="#2b1b1d" stroke="#c39466"><circle cx="81" cy="61" r="3"/><circle cx="81" cy="225" r="3"/><circle cx="639" cy="61" r="3"/><circle cx="639" cy="225" r="3"/></g>
    <path d="M316 267H404" fill="none" stroke="#dca579" stroke-opacity=".44"/>
    <text x="360" y="280" font-size="9" text-anchor="middle" fill="#e9c3a1" font-family="monospace" letter-spacing="2.5">PEARL / SLIDING DISCLOSURE</text></svg></span>
    <span class="bar"><span class="label"><slot name="label">Pearl Fold</slot></span><span class="state" aria-hidden="true"></span></span></summary>
    <div class="content"><slot></slot></div></details>`;
    this.#details=root.querySelector("details");
    this.#details.addEventListener("toggle",()=>{
      if(this.open!==this.#details.open){
        this.toggleAttribute("open",this.#details.open);
        this.dispatchEvent(new CustomEvent("inlay-toggle",{detail:{open:this.open},bubbles:true,composed:true}));
      }
    });
  }
  attributeChangedCallback(){this.#details.open=this.open;}
  connectedCallback(){this.#details.open=this.open;}
  get open(){return this.hasAttribute("open");}
  set open(value){this.toggleAttribute("open",Boolean(value));}
}
if(!customElements.get(tag))customElements.define(tag,PearlFold);
