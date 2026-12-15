import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve(process.env.INLAY_SITE||'.');
const browser=process.env.CHROME_PATH||process.env.CHROMIUM_BIN||'chromium';
const profile=await mkdtemp(join(tmpdir(),'inlay-browser-'));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const server=createServer(async(req,res)=>{
  try{
    const pathname=new URL(req.url,'http://localhost').pathname;
    const file=resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
    if(!file.startsWith(root+sep))return res.writeHead(403).end();
    const types={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml'};
    const bytes=await readFile(file);
    res.writeHead(200,{'Content-Type':types[file.split('.').at(-1)]||'text/plain'}).end(bytes);
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const chrome=spawn(browser,['--no-sandbox','--headless','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
let stderr='',launchError,ws;
chrome.stderr.on('data',data=>{stderr=(stderr+data).slice(-4000);});
chrome.on('error',error=>{launchError=error;});
try{
  let port;
  for(let i=0;i<300 && !port;i++){
    if(launchError)throw launchError;
    if(chrome.exitCode!==null)throw Error('Chromium exited: '+stderr);
    await delay(100);
    port=(await readFile(join(profile,'DevToolsActivePort'),'utf8').catch(()=>'' )).split('\n')[0];
  }
  assert(port,'Chromium did not start: '+stderr);
  const [tab]=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  ws=new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true});});
  let id=0;const queue=new Map(),exceptions=[];
  ws.addEventListener('message',event=>{
    const data=JSON.parse(event.data),slot=queue.get(data.id);
    if(data.method==='Runtime.exceptionThrown')exceptions.push(data.params.exceptionDetails.text);
    if(!slot)return;
    queue.delete(data.id);
    if(data.error)slot.reject(new Error(data.error.message));else slot.resolve(data.result);
  });
  const cdp=(method,params={})=>new Promise((resolve,reject)=>{
    queue.set(++id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));
  });
  const run=async expression=>{
    const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const open=async path=>{
    await cdp('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+path});
    for(let i=0;i<100;i++){
      await delay(40);
      if(await run('location.pathname==='+JSON.stringify(path)+'&&document.readyState==="complete"'))return;
    }
    throw Error('Page never loaded: '+path);
  };
  await cdp('Runtime.enable');
  await open('/');
  assert.equal(await run("!!document.querySelector('inlay-pearl-fold')?.shadowRoot && !!customElements.get('inlay-pearl-fold')"),true);
  await open('/pearl-fold/');
  await cdp('Page.bringToFront');
  await cdp('Emulation.setFocusEmulationEnabled',{enabled:true});
  await run(`
    window.h=document.querySelector('inlay-pearl-fold');
    window.d=h.shadowRoot.querySelector('details');
    window.summary=h.shadowRoot.querySelector('summary');
    window.latch=h.shadowRoot.querySelector('.latch');
    window.left=h.shadowRoot.querySelector('.left');
    window.right=h.shadowRoot.querySelector('.right');
    window.flower=h.shadowRoot.querySelector('.flower');
    window.state=()=>[h.open,d.open];
    window.motion=()=>[getComputedStyle(latch).transform,getComputedStyle(left).transform,getComputedStyle(right).transform,Number(getComputedStyle(flower).opacity)];
    window.phase=ms=>{
      motion();
      for(const animation of h.shadowRoot.getAnimations()){animation.pause();animation.currentTime=ms;}
      return motion();
    };
    window.changes=[];
    h.addEventListener('inlay-toggle',e=>changes.push([e.detail.open,e.bubbles,e.composed]));
    summary.focus();
  `);
  assert.deepEqual(await run('state()'),[false,false]);
  assert.equal(await run('h.shadowRoot.activeElement===summary'),true);
  for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key:' ',code:'Space',windowsVirtualKeyCode:32});
  await delay(38);
  assert.deepEqual(await run('state()'),[true,true]);
  assert.deepEqual(await run('changes'),[[true,true,true]]);
  const identity=transform=>['none','matrix(1, 0, 0, 1, 0, 0)'].includes(transform);
  const latch=await run('phase(66)');
  assert.equal(identity(latch[0]),false);
  assert.equal(identity(latch[1]),true);
  assert.equal(identity(latch[2]),true);
  assert.equal(latch[3],0);
  const draw=await run('phase(188)');
  assert.equal(identity(draw[1]),false);
  assert.equal(identity(draw[2]),false);
  assert.notEqual(draw[1],draw[2]);
  assert.equal(draw[3],0);
  const reveal=await run('phase(440)');
  assert.ok(reveal[3]>0 && reveal[3]<1);
  await run('h.shadowRoot.getAnimations().forEach(a=>a.finish())');
  assert.equal((await run('motion()'))[3],1);
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  await run('h.open=false');
  await delay(40);
  assert.deepEqual(await run('state()'),[false,false]);
  assert.deepEqual(await run('changes'),[[true,true,true]],'Programmatic property does not dispatch the custom event');
  assert.equal(await run("(motion(),getComputedStyle(h.shadowRoot.querySelector('.content')).animationName,h.shadowRoot.getAnimations().length)"),0);
  assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true);
  const [x,y]=await run("(summary.scrollIntoView({block:'center'}),[summary.getBoundingClientRect().x+summary.offsetWidth/2,summary.getBoundingClientRect().y+summary.offsetHeight-20])");
  await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await delay(110);
  assert.deepEqual(await run('state()'),[true,true]);
  assert.deepEqual(await run('changes'),[[true,true,true],[true,true,true]]);
  assert.equal(await run("(motion(),getComputedStyle(h.shadowRoot.querySelector('.content')).animationName,h.shadowRoot.getAnimations().length)"),0);
  await open('/seal-selector/');
  assert.equal(await run('!!customElements.get("inlay-seal-selector")&&!customElements.get("inlay-pearl-fold")'),true);
  await run(`window.seal=document.querySelector('inlay-seal-selector');
    window.form=document.querySelector('form');
    window.radios=[...seal.shadowRoot.querySelectorAll('input')];
    window.selection=[];
    seal.addEventListener('inlay-change',e=>selection.push([e.detail.value,e.bubbles,e.composed]));
    radios[1].focus();`);
  assert.equal(await run('new FormData(form).get("density")'),'comfortable');
  for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  assert.equal(await run('new FormData(form).get("density")'),'spacious');
  assert.deepEqual(await run('selection'),[['spacious',true,true]]);
  await run('form.reset()');
  assert.equal(await run('new FormData(form).get("density")'),'comfortable');
  const [sx,sy]=await run("(radios[0].closest('label').scrollIntoView({block:'center'}),[radios[0].getBoundingClientRect().x+radios[0].offsetWidth/2,radios[0].getBoundingClientRect().y+radios[0].offsetHeight/2])");
  await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:sx,y:sy}]});
  await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await delay(100);
  assert.equal(await run('new FormData(form).get("density")'),'compact');
  assert.deepEqual(await run('selection'),[['spacious',true,true],['compact',true,true]]);
  assert.equal(await run('seal.shadowRoot.getAnimations().length'),0);
  assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true);
  assert.equal(await run('(seal.setAttribute("disabled",""),new FormData(form).has("density"))'),false);
  assert.equal(await run('(seal.removeAttribute("disabled"),new FormData(form).get("density"))'),'compact');
  await open('/tea-timer/');
  assert.equal(await run('!!customElements.get("inlay-tea-timer")&&!customElements.get("inlay-pearl-fold")'),true);
  await run(`window.tea=document.querySelector('inlay-tea-timer');
    window.starter=tea.shadowRoot.querySelector('.run');
    window.reset=tea.shadowRoot.querySelector('.reset');
    window.timeread=tea.shadowRoot.querySelector('output');
    window.timerEvents=[];
    tea.addEventListener('inlay-timer',e=>timerEvents.push([e.detail.state,e.bubbles,e.composed]));
    tea.duration=2;
    starter.focus();`);
  assert.equal(await run('timeread.value'),'0:02');
  for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key:' ',code:'Space',windowsVirtualKeyCode:32});
  assert.equal(await run('tea.state'),'running');
  await delay(260);
  for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key:' ',code:'Space',windowsVirtualKeyCode:32});
  const paused=await run('tea.remaining');
  assert.ok(paused>0&&paused<2000);
  await delay(130);
  assert.equal(await run('tea.remaining'),paused);
  const [tx,ty]=await run("(starter.scrollIntoView({block:'center'}),[starter.getBoundingClientRect().x+starter.offsetWidth/2,starter.getBoundingClientRect().y+starter.offsetHeight/2])");
  await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:tx,y:ty}]});
  await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  for(let i=0;i<40;i++){if(await run('tea.state==="done"'))break;await delay(90);}
  assert.equal(await run('tea.state'),'done');
  assert.equal(await run('timeread.value'),'0:00');
  assert.equal(await run('tea.shadowRoot.querySelector("[role=status]").textContent'),'Time is up.');
  assert.equal(await run('tea.shadowRoot.getAnimations().length'),0);
  await run('reset.click()');
  assert.deepEqual(await run('timerEvents'),[['running',true,true],['paused',true,true],['running',true,true],['done',true,true],['ready',true,true]]);
  assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true);
  assert.equal(await run("(tea.start(),tea.remove(),tea.state)"),'paused');
  await open('/examples/preference-tray/');
  assert.equal(await run("document.querySelector('#state').textContent"),'No form data read yet.');
  await run("document.querySelector('#tray').requestSubmit()");
  assert.equal(await run("document.querySelector('#state').textContent"),'Density: comfortable.');
  await run("document.querySelector('inlay-seal-selector').shadowRoot.querySelector('input[value=spacious]').focus()");
  for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key:' ',code:'Space',windowsVirtualKeyCode:32});
  await run("document.querySelector('#tray').requestSubmit()");
  assert.equal(await run("document.querySelector('#state').textContent"),'Density: spacious.');
  await run("document.querySelector('#enable').click();document.querySelector('#tray').requestSubmit()");
  assert.equal(await run("document.querySelector('#state').textContent"),'Density omitted (disabled).');
  await run("document.querySelector('#tray').reset()");
  await run("document.querySelector('#tray').requestSubmit()");
  assert.equal(await run("document.querySelector('#state').textContent"),'Density: comfortable.');
  assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true);
  assert.deepEqual(exceptions,[]);
  if(process.env.SCREENSHOT){
    const {data}=await cdp('Page.captureScreenshot',{format:'png'});
    await import('node:fs/promises').then(fs=>fs.writeFile(process.env.SCREENSHOT,Buffer.from(data,'base64')));
  }
  console.log('Verified gallery, disclosure staging, isolated package entry points, mobile touch, reduced motion, native radio arrows, form submission/reset/disabled, and timer pause/resume/completion/cleanup.');
}finally{
  ws?.close();
  if(chrome.exitCode===null)chrome.kill();
  server.close();
  await delay(180);
  await rm(profile,{recursive:true,force:true,maxRetries:3});
}
