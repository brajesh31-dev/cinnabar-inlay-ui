const tag="inlay-seal-selector";
const examples=[
  {value:"compact",label:"Compact",description:"Fit more rows in the same space."},
  {value:"comfortable",label:"Comfortable",description:"Keep a balanced space between rows."},
  {value:"spacious",label:"Spacious",description:"Give each row extra separation."}
];
const artwork=idx=>{
  const gap=4+(idx%3)*4;
  return `<svg viewBox="0 0 150 88" aria-hidden="true">
    <path d="M25 15H125L137 27V61L125 73H25L13 61V27Z" fill="#301a21" stroke="#edba8d" stroke-opacity=".46" stroke-width="1.2"/>
    <path d="M27 20H123L131 28V60L123 68H27L19 60V28Z" fill="#7e3732" stroke="#bd8e70" stroke-opacity=".65"/>
    <path d="M33 26H117L124 33V55L117 62H33L26 55V33Z" fill="#592a2e" stroke="#f4c494" stroke-opacity=".41"/>
    <g class="stamp" fill="none" stroke="#f0d5b0" stroke-linecap="round"><path d="M54 ${44-gap}H96M50 44H100M57 ${44+gap}H93" stroke-width="2.3"/><path d="M44 47V41M106 47V41" stroke-width="1.2"/></g>
    <circle cx="29" cy="44" r="1.6" fill="#ecd0a6"/><circle cx="121" cy="44" r="1.6" fill="#ecd0a6"/>
    <path class="seal-rim" d="M30 23H120L128 31V57L120 65H30L22 57V31Z" fill="none" stroke="#ebc1a5" stroke-width="1.5"/>
  </svg>`;
};

export class SealSelector extends HTMLElement{
  static formAssociated=true;
  static observedAttributes=["value","disabled"];
  #internals; #group; #options=[...examples]; #select; #initial;
  constructor(){
    super();
    this.#internals=this.attachInternals();
    const root=this.attachShadow({mode:"open"});
    root.innerHTML=`<style>
      :host{display:block;min-width:0;color:#f1debe;font:15px/1.4 system-ui,sans-serif}
      fieldset{padding:clamp(.8rem,3vw,1.3rem);margin:0;border:1px solid #86584c;border-radius:1rem;background:linear-gradient(135deg,#3c2228,#291a24);min-inline-size:0}
      legend{font:600 1.13rem Georgia,serif;color:#fff0cb;background:#553236;padding:.35rem .8rem;border:1px solid #af775c;border-radius:.45rem}
      .plates{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));gap:.65rem}
      label{display:grid;grid-template-columns:auto 1fr;align-content:start;gap:.2rem .42rem;padding:.5rem .55rem .6rem;min-width:0;cursor:pointer;border:1px solid #975f57;border-radius:.65rem;background:linear-gradient(147deg,#623235,#3c2730);transition:background-color 190ms,color 190ms;color:#f4ddbb}
      label:has(input:checked){border-color:#edcea4;background:linear-gradient(147deg,#734239,#483138)}
      label:has(input:focus-visible){outline:2px solid #fff0c2;outline-offset:2px}
      label:has(input:disabled){cursor:default;opacity:.65}
      input{accent-color:#efe0b1;margin:0;align-self:center}
      svg{width:100%;max-height:90px;grid-column:1/-1;display:block;margin-bottom:.15rem}
      .stamp,.seal-rim{transform-box:fill-box;transform-origin:center;transition:transform 255ms cubic-bezier(.22,1.2,.34,1),opacity 235ms ease}
      .seal-rim{opacity:0;transform:scale(1.07)}
      input:checked~svg .stamp{transform:scale(.9)}
      input:checked~svg .seal-rim{opacity:.85;transform:scale(1);transition-delay:83ms}
      .text{font-weight:760;min-width:0;overflow-wrap:anywhere}
      .note{grid-column:1/-1;color:#e6c8ad;font-size:.78rem;overflow-wrap:anywhere}
      @media(prefers-reduced-motion:reduce){label,.stamp,.seal-rim{transition:none!important}}
    </style><fieldset><legend><slot name="label">Display density</slot></legend><div class="plates"></div></fieldset>`;
    this.#group=root.querySelector("fieldset");
    this.#select=root.querySelector(".plates");
    this.#select.addEventListener("change",event=>{
      if(event.target.type!=="radio"||!event.target.checked)return;
      this.value=event.target.value;
      this.dispatchEvent(new CustomEvent("inlay-change",{detail:{value:this.value},bubbles:true,composed:true}));
    });
    this.#render();
  }
  connectedCallback(){this.#initial??=this.value;this.#sync();}
  attributeChangedCallback(){this.#sync();}
  formDisabledCallback(disabled){this.#group.disabled=disabled;}
  formResetCallback(){this.value=this.#initial;}
  formStateRestoreCallback(state){this.value=state;}
  get options(){return this.#options.map(option=>({...option}));}
  set options(raw){
    if(!Array.isArray(raw)||!raw.length)return;
    const values=new Set(), normalized=[];
    for(const option of raw){
      if(!option||typeof option.value!=="string"||!option.value||values.has(option.value)||typeof option.label!=="string"||!option.label)continue;
      values.add(option.value);
      normalized.push({value:option.value,label:option.label,description:String(option.description??"")});
    }
    if(!normalized.length)return;
    this.#options=normalized;
    this.#render();
  }
  get value(){
    const candidate=this.getAttribute("value");
    return this.#options.some(option=>option.value===candidate)?candidate:this.#options[0].value;
  }
  set value(raw){
    if(this.#options.some(option=>option.value===raw))this.setAttribute("value",raw);
  }
  #render(){
    this.#select.replaceChildren(...this.#options.map((option,index)=>{
      const label=document.createElement("label");
      const radio=document.createElement("input");
      const text=document.createElement("span");
      const note=document.createElement("span");
      radio.type="radio";radio.name="seal";radio.value=option.value;
      const graphic=document.createElement("template");graphic.innerHTML=artwork(index);
      text.className="text";text.textContent=option.label;
      note.className="note";note.id="option-note-"+index;note.textContent=option.description;
      if(option.description){
        radio.setAttribute("aria-describedby",note.id);
        radio.setAttribute("aria-label",option.label);
      }
      label.append(radio,text,graphic.content,note);
      return label;
    }));
    this.#sync();
  }
  #sync(){
    for(const control of this.#select.querySelectorAll("input"))control.checked=control.value===this.value;
    this.#internals.setFormValue(this.value);
    this.#group.disabled=this.matches(":disabled")||this.hasAttribute("disabled");
  }
}
if(!customElements.get(tag))customElements.define(tag,SealSelector);
