'use strict';
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const body = document.body;
const lines = {
  hello:['Вера Сергеевна,','с Новым годом!','answer','Спасибо, Сонечка'],
  really:['Вы думаете,','это всё?)','answer','А что, нет, что ли?!'],
  ready:['Ну… как вам сказать.','Готовы?','choice'],
  yes:['Ура!','Поехали...','next'],
  no:['А зря!','Поехали...','next'],
  decorate:['Предлагаю сначала добавить','новогоднего настроения...','count'],
  pretty:['Вот так','намного лучше!','answer','Какая красота'],
  final:['Спасибо)','Мне тоже нравится','toGames']
};
Object.assign(lines,{
 end0:['Надеюсь, вам понравились','мини-игры!','answer','А что-то ещё будет?'],
 end1:['Один','вопрос…','answer','Мне уже страшно'],
 end2:['Вера Сергеевна, а знаете,','почему я вам нравлюсь?)','answer','И почему же?'],
 end3:['Значит, всё-таки','нравлюсь!','answer','Соня!'],
 end4:['Шучу, шучу… Но, если что,','вы тоже мне нравитесь)','answer','Это я уже поняла…'],
 end5:['А если серьёзно, то спасибо вам за этот год.','Надеюсь, что в следующем году ЦМа в моей жизни будет так же много.','answer','Приходи, конечно, дальше'],
 end6:['С Новым годом,','Вера Сергеевна!','answer','И тебя, Сонечка!'],
 bye:['До встречи','в новом году!','return']
});
let stage='hello', level=0, lock=false, enabled=false, ac, timer;
function effect(el, frames, duration) {
  if(!reduced.matches && el.animate) el.animate(frames,{duration,easing:'ease-out'});
}
function render(name){
  stage=body.dataset.stage=name;
  const [text,accent,action,reply]=lines[name];
  const em=document.createElement('em');
  em.textContent=accent;
  $('line').replaceChildren(text+' ',em);
  for(const el of $('actions').children) el.hidden=el.id!==action;
  if(reply) $('answer').querySelector('span').textContent=reply;
  if(action==='count') $('count').textContent=5;
  effect($('line'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],280);
  effect($(action),[{opacity:0,transform:'translateY(8px) scale(.95)'},{opacity:1,transform:'none'}],250);
  effect($('letter'),[{transform:'translateY(0)'},{transform:'translateY(-7px)'},{transform:'translateY(0)'}],380);
  $('line').classList.toggle('thanks',name==='end5');
  if(keyFocus) (action==='choice'?$('yes'):$(action)).focus({preventScroll:true});
}
let keyFocus=false;
addEventListener('keydown',()=>keyFocus=true);
addEventListener('pointerdown',()=>keyFocus=false);
function go(name,send=false){
  if(lock) return;
  lock=true;
  pop(send?580:440);
  if(send)effect($('answer').querySelector('svg'),[{transform:'none'},{transform:'translate(11px,-11px)',opacity:0}],150);
  timer=setTimeout(()=>{if(name==='banquet')banquet();else render(name);lock=false},reduced.matches?0:send?155:65);
}
$('answer').onclick=()=>{
 const next=stage.startsWith('end')?(stage==='end6'?'banquet':'end'+(+stage.slice(3)+1)):{hello:'really',really:'ready',pretty:'final'}[stage];
 if(next)go(next,true);
};
$('yes').onclick=()=>go('yes');
$('no').onclick=()=>go('no');
$('next').onclick=()=>go('decorate');
$('reset').onclick=$('begin').onclick=()=>{
  page('story');
  clearTimeout(timer);lock=false;level=0;
  flakes=[];bits=[];ctx.clearRect(0,0,W,H);
  document.querySelectorAll('.addition.visible').forEach(el=>el.classList.remove('visible'));
  body.dataset.level=0;
  render('hello');pop(370);
};
$('count').onclick=()=>{
  if(lock || stage!=='decorate') return;
  body.dataset.level=++level;
  if(level===1) snow();
  if(level>=2 && level<=4) $(['','','lights','spruce','tree'][level]).classList.add('visible');
  if(level===5) {
    lock=true;burst();crackle();
    $('count').hidden=true;
    timer=setTimeout(()=>{render('pretty');lock=false}, reduced.matches?100:560);
  } else {
    pop(390+70*level);
    $('count').textContent=5-level;
    effect($('count'),[{transform:'scale(.82)'},{transform:'scale(1.07)'},{transform:'none'}],230);
  }
};
// Short interface sounds, only when explicitly enabled.
$('sound').onclick=()=>{
  try{
    ac??=new (window.AudioContext||window.webkitAudioContext)();
    ac.resume();enabled=!enabled;
    $('sound').setAttribute('aria-pressed',String(enabled));
    $('sound').title=enabled?'Выключить звук':'Включить звук';
    pop(520);
  }catch{ $('sound').title='Звук недоступен'; $('sound').disabled=true; }
};
function pop(freq){
  if(!enabled)return;
  const voice=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime;
  voice.frequency.setValueAtTime(freq*.63,t);
  voice.frequency.exponentialRampToValueAtTime(freq,t+.07);
  gain.gain.setValueAtTime(.001,t);
  gain.gain.exponentialRampToValueAtTime(.1,t+.01);
  gain.gain.exponentialRampToValueAtTime(.0001,t+.18);
  voice.connect(gain).connect(ac.destination);voice.start();voice.stop(t+.2);
}
function crackle(){
  if(!enabled)return;
  const b=ac.createBuffer(1,ac.sampleRate*.45,ac.sampleRate),arr=b.getChannelData(0);
  for(let i=0;i<arr.length;i++)arr[i]=(Math.random()-.5)*(.34*Math.exp(-i/1800)+(Math.random()<.016?.22:0)*(1-i/arr.length));
  const src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start();
}
// Scattered ink details on the postcard
const sky=[
 [13,24,49,-13],[84,29,65,14],[19,70,67,13],[90,73,45,-11],[69,85,29,10,1],[35,12,28,12,1],
 [23,37,21,-3,1],[76,57,26,0,1],[7,61,17,6],[64,16,20,8,1],[30,79,19,6,1],[94,41,14,0],[28,17,13,5,1]
];
for(const [i,[x,y,size,angle,extra]] of sky.entries()){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 s.setAttribute('viewBox','0 0 64 64');
 s.innerHTML='<use href="#'+(i<6?'flake':'spark')+'"/>';
 if(extra)s.classList.add('extra');
 s.style.cssText='left:'+x+'%;top:'+y+'%;--a:'+angle+'deg;--w:clamp('+size*.49+'px,'+size/13+'vw,'+size*1.25+'px);color:'+(i<6?'#a0ccfc':'#ffc637');
 $('doodles').append(s);
}
for(const [x,y,w] of [[7,36,6],[10,78,9],[17,48,8],[23,12,6],[29,58,5],[26,80,8],[33,29,6],[64,28,7],[73,18,8],[81,45,6],[84,80,9],[94,19,6],[96,57,9],[58,91,6],[72,68,5],[42,89,6],[4,16,5],[8,52,4]]){
 let d=document.createElement('i');d.className='dot'+(x>15&&x<85?' extra':'');
 d.style.cssText='left:'+x+'%;top:'+y+'%;--a:0deg;--w:'+w+'px;color:#afd6ff';
 $('doodles').append(d);
}
const colors=['#ff534d','#ffc538','#22c48c','#388dff','#ff779d'];
const SVG=(box,inside)=>'<svg viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+inside+'</svg>';
function garland(){
  const inset=W<680?0:Math.min(W*.245,122+W*.045);
  let loops=W<980?2:3,span=(W-inset*2)/loops,depth=W<680?24:body.dataset.page==='party'?25:Math.min(H*.085,span*.24,82),bulbs=Math.max(4,Math.round(span/54));
  let lamps='',wire='M'+inset+' -6';
  for(let j=0;j<loops;j++){
    wire+=' q'+span/2+' '+depth*2+' '+span+' 0';
    for(let i=0;i<bulbs;i++){
      let t=(i+.5)/bulbs,x=inset+span*(t+j),y=4*t*(1-t)*depth-6,
          a=-Math.atan(4*depth*(1-2*t)/span)*57.3,c=colors[(j*bulbs+i)%5];
      lamps+='<g transform="translate('+x+' '+y+') rotate('+a+') scale('+(W<680?.57:1)+')"><path d="M0 0v10" stroke="#154459" stroke-width="3"/><rect x="-6" y="7" width="12" height="10" rx="3" fill="#204759"/><g class="lamp" style="animation-delay:-'+t*3+'s"><ellipse cy="24" rx="8" ry="12" fill="'+c+'" style="filter:drop-shadow(0 0 7px '+c+')"/><ellipse cx="-3" cy="22" rx="2" ry="4" fill="#ffffffb5"/></g></g>';
    }
  }
  $('lights').innerHTML=SVG('0 0 '+W+' '+H,'<path d="'+wire+'" fill="none" stroke="#245068" stroke-width="3"/>'+lamps);
}
function branches(){
  let b='';
  function sprig(x,y,angle,k){
    b+='<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+k+')" stroke-linecap="round"><path d="M-18 0Q89 -3 216 0" stroke="#25645c" fill="none" stroke-width="7"/>';
    for(let i=0;i<19;i++){
      let len=51-i*1.53,px=i*11;
      for(let sign of [-1,1])b+='<path d="M'+px+' 0q18 '+sign*8+' '+(len*.8)+' '+sign*(len+6*Math.sin(i*7))+'" fill="none" stroke="'+['#0e7463','#0d906f','#46ac83','#1d8366'][i%4]+'" stroke-width="7"/>';
    }
    b+='</g>';
  }
  sprig(-10,205,-67,.92);sprig(0,209,-38,.92);sprig(0,212,-10,1.14);sprig(15,206,14,.78);
  for(const [x,y] of [[63,148],[86,158],[62,173],[142,216],[162,206],[36,70]]) b+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="#f24850" stroke="#943044" stroke-width="2"/><circle cx="'+(x-3)+'" cy="'+(y-4)+'" r="3" fill="#ffcfc2"/>';
  const branch=SVG('0 0 310 300',b);
  $('spruce').innerHTML=branch;
}
function tree(){
  let t='<ellipse cx="153" cy="332" rx="144" ry="13" fill="#bddaf8"/><g stroke="#193954" stroke-width="4" stroke-linejoin="round"><rect x="125" y="240" width="35" height="87" rx="6" fill="#b86f40"/>';
  for(let i=2;i>=0;i--){
    let y=22+i*54,k=.75+i*.18;
    t+='<g transform="translate(142 '+y+') scale('+k+')"><path d="M0 0Q-33 74 -101 132Q-117 151 -65 143Q-37 162 0 150Q30 166 61 145Q121 151 99 129Q35 66 0 0Z" fill="'+['#36bb88','#18a578','#0c8a69'][i]+'"/><path d="M-100 133Q-61 138 -46 127Q-12 146 15 128Q46 140 65 129Q80 137 101 131Q116 152 61 145Q30 166 0 150Q-37 162 -65 143Q-115 151 -100 133" fill="white" stroke-width="2.6"/></g>';
  }
  t+='<path d="M142 2L153 26L180 30L160 50L165 75L142 62L118 75L123 49L104 30L131 26Z" fill="#ffc63a"/>';
  for(const [i,[x,y]] of [[134,94],[104,148],[178,141],[148,188],[78,231],[208,226],[139,251]].entries())
    t+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="'+colors[[0,1,3][i%3]]+'"/><circle cx="'+(x-3)+'" cy="'+(y-4)+'" r="3.5" fill="white" stroke="none"/>';
  for(const [x,y,k,c,r] of [[175,254,1,'#f65156','#ffdf69'],[23,276,.77,'#3987f7','#fff'],[109,290,.62,'#ffce44','#ef555a']]){
    t+='<g transform="translate('+x+' '+y+') scale('+k+')"><rect x="4" y="12" width="98" height="68" rx="6" fill="'+c+'"/><rect width="106" height="23" rx="5" fill="'+c+'"/><path d="M45 1H61V79H45Z" stroke="none" fill="'+r+'"/><path d="M53 0C-6 -2 27 -42 53 -2C72 -40 111 -4 53 0Z" fill="'+r+'"/></g>';
  }
  $('tree').innerHTML=SVG('0 0 300 350',t+'</g>');
}
branches();tree();
// Only run the canvas while there are moving particles.
const canvas=$('particles'),ctx=canvas.getContext('2d');
let W,H,flakes=[],bits=[],running=false,last=0;
function resize(){
  const ratio=Math.min(2,devicePixelRatio||1);
  W=canvas.clientWidth;H=canvas.clientHeight;
  canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
  ctx.setTransform(ratio,0,0,ratio,0,0);
  garland();
  if(level>0&&body.dataset.page!=='games')snow();
}
function snow(){
  flakes=Array.from({length:Math.min(155,Math.round(W/7)+20)},()=>({
    x:Math.random()*W,y:Math.random()*H,r:1.6+Math.random()*3.5,v:28+Math.random()*65,p:Math.random()*6.28
  }));start();
}
function start(){
  if(!running){running=true;last=performance.now();requestAnimationFrame(frame)}
}
function burst(){
  bits=Array.from({length:165},(_,i)=>{
    let angle=Math.random()*2-1,speed=.73+Math.random()*.55;
    return {x:W/2,y:H,vx:Math.sin(angle)*W*speed*.74,vy:-Math.cos(angle)*H*speed*1.95,
      a:Math.random()*6,w:6+Math.random()*7,c:colors[i%5],life:0,spin:Math.random()*12-6};
  });
  start();
}
function frame(now){
  const dt=Math.min(.035,(now-last)/1000);last=now;
  ctx.clearRect(0,0,W,H);
  const holiday=body.dataset.page==='party';
  for(const p of flakes){
    if(!reduced.matches){
      p.y+=p.v*dt;p.x+=Math.sin(now*.001+p.p)*dt*21;
      if(p.y>H+7){p.y=-8;p.x=Math.random()*W}
    }
    if(holiday&&Math.abs(p.x-W/2)<Math.min(W*.48,460))continue;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=p.r<3?'#b9dbfeb0':'#fff';ctx.fill();
    if(p.r>=3){ctx.strokeStyle='#aaceed75';ctx.stroke()}
  }
  for(const p of bits){
    p.life+=dt;
    if(reduced.matches){
      p.x=W/2+p.vx*.62;p.y=H+p.vy*.37;
      ctx.globalAlpha=Math.max(0,1-p.life*.8);
    }else{
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.spin*dt;
      p.vx*=Math.exp(-1.36*dt);p.vy+=H*dt*1.98;
      if(p.vy>H*.48)p.vy=H*.48;
    }
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);
    ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-3,p.w,5+Math.sin(p.a)*3);ctx.restore();
  }
  ctx.globalAlpha=1;
  bits=bits.filter(p=>p.y<H+22&&p.life<(reduced.matches?1.3:5));
  running=!!(bits.length || (flakes.length&&!reduced.matches));
  if(running)requestAnimationFrame(frame);
}
resize();addEventListener('resize',resize);
reduced.addEventListener?.('change',()=>{if(level)start()});

const controls=['begin','playAgain','talkAgain','leave'];
const glyphs=[
 '<path d="M3 11 12 3l9 8v10h-6v-7H9v7H3z"/>',
 '<path d="M8 6h8q4 0 5 6l1 5c0 4-3 4-5 1l-2-2H9l-2 2c-2 3-5 3-5-1l1-5q1-6 5-6Z M8 9v5m-2.5-2.5h5m5.5 1h.2m1.4-2.4h.2"/>',
 '<path d="M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6z"/>',
 '<path d="M10 3H4v18h6M9 12h12m-5-5 5 5-5 5"/>'
];
controls.forEach((id,i)=>$(id).insertAdjacentHTML('afterbegin',svg(glyphs[i])));
let unlocked=false;
try{unlocked=localStorage.getItem('vs.sonya2027.end')==='yes'}catch{}
$('chapters').hidden=!unlocked;
function page(name){
 clearTimeout(timer);lock=false;
 arcade.stop();
 body.dataset.page=name;
 for(const id of ['story','arcade','party'])$(id).hidden=id!==(name==='games'?'arcade':name);
 $('gamecss').media=name==='games'?'all':'not all';
 $('scene').hidden=name==='games';$('sky').hidden=name!=='games';
 $('chapters').hidden=!unlocked||name==='party';
 $('picture').replaceChildren();
 bits=[];flakes=[];ctx.clearRect(0,0,W,H);
 if(name!=='games')resize();
 else $('toast').textContent='';
 window.scrollTo(0,0);
}
function winter(){
 level=5;body.dataset.level=5;
 document.querySelectorAll('.addition').forEach(el=>el.classList.add('visible'));
}
function dialogue(){winter();page('story');render('end0');pop(630)}
$('toGames').onclick=$('playAgain').onclick=()=>{pop(480);arcade.menu()};
$('talkAgain').onclick=dialogue;
$('return').onclick=$('chapters').onclick=()=>banquet(true);
$('leave').onclick=()=>{
 page('story');render('bye');$('chapters').hidden=true;
};
function banquet(revisit=false){
 winter();page('party');
 const photo=$('picture'),blue=$('blue'),label=$('caption');
 photo.innerHTML=dinner();
 const titles=['Нажимайте на цифры','Стол на четырнадцать!','Скатерть на месте','14 комплектов приборов','Мандарины','Оливье','Бутерброды','Сок','Конфеты','Торт! Остался один хлопок…'];
 let n=revisit?10:0;
 const parts=Array.from(photo.querySelectorAll('[data-at]'));
 function paint(){
  const final=n===10;
  $('steps').hidden=final;
  $('destinations').hidden=!final;
  if(!n||final)$('closing').innerHTML=final?'Спасибо за <em>прохождение!</em>':'Накроем <em>на стол?</em>';
  for(const p of parts)if(+p.dataset.at<=n)p.classList.add('arrived');
  photo.classList.toggle('fullTable',final);
  if(!final){
    blue.textContent=10-n;
    label.textContent=titles[n];
  }else{
    unlocked=true;
    try{localStorage.setItem('vs.sonya2027.end','yes')}catch{}
    if(!revisit){
      crackle();burst();
      effect($('closing'),[{opacity:0,transform:'scale(.85)'},{opacity:1,transform:'scale(1.05)'},{transform:'none'}],520);
    }
    $('closing').focus({preventScroll:true});
  }
 }
 photo.classList.toggle('instant',revisit);
 blue.onclick=()=>{
  if(n>=10)return;
  n++;if(n<10)pop(430+n*41);paint();
 };
 paint();
 if(!revisit&&keyFocus)blue.focus({preventScroll:true});
}
