'use strict';
const arcade=(()=>{
'use strict';
const $=s=>document.querySelector(s);
const main=$('#arcade');
const games=[
 ['Все в кадре',23,'#c6e4ff','В каждом раунде поймайте всех четверых в кадре. Как только рамка станет зелёной, снимайте!',0],
 ['Посчитаем баллы?',8,'#c8f3e4','10 школ, 8 станций. У кого больше всего баллов?',5],
 ['Битва с отчётами',20,'#ffd7dc','Закройте все уведомления за 20 секунд. Иногда одно закрываете, а открываются два…',3]
];
let state={times:{}};
const key='vs.sonya2027.games';
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.times)state=saved}catch{}
const clock=t=>'<span class="clock">'+icon('time')+t+'</span>';
const fmt=s=>s>=60?Math.floor(s/60)+' мин'+(s%60?' '+s%60+' с':''):s+' с';
const duration=i=>state.times[i]??games[i][1];
const sum=arr=>arr.reduce((s,i)=>s+duration(i),0);
const play='<span class="run">'+icon('play')+'</span>';
let where='home',id=-1,sessionNumber=0,first=0,ended=false,cancel=[],toastTimer,queue=null,total=0;
function cancelRound(){sessionNumber++;cancel.forEach(f=>f());cancel=[]}
function later(fn,ms){
 const token=sessionNumber,t=setTimeout(()=>{if(token===sessionNumber)fn()},ms);cancel.push(()=>clearTimeout(t));
}
function everyFrame(fn){
 let handle;const token=sessionNumber;
 function update(){if(token!==sessionNumber)return;fn();if(token===sessionNumber)handle=requestAnimationFrame(update)}
 handle=requestAnimationFrame(update);cancel.push(()=>cancelAnimationFrame(handle));
}
function show(page,html){
 where=page;main.innerHTML=html;window.scrollTo(0,0);
 main.querySelector('h1')?.focus({preventScroll:true});
}
function notice(message){
 clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('visible');
 toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),1600);
}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
}
function tick(freq=530){pop(freq)}
const order=games.map((_,i)=>i);
const back='<button class="back" data-home>'+icon('grid')+'Все игры</button>';
function menu(){
 page('games');
 cancelRound();queue=null;id=-1;
 show('home','<section class="home"><h1>Новогодние <em>игры</em></h1><p class="subtitle">Вера Сергеевна, у нас к вам всего три маленькие просьбы…</p><div class="games">'+games.map(([title,seconds,bg,desc,picture],i)=>
 '<article class="card '+(state.times[i]?'passed':'')+'" style="--bg:'+bg+'"><button class="open" data-game="'+i+'" aria-label="Играть — '+title+'">'+artwork(picture)+'<span class="name">'+title+'</span><span class="row">'+clock((state.times[i]?'За ': '≈ ')+fmt(duration(i)))+(state.times[i]?'<span class="run">'+icon('done')+'</span>':play)+'</span></button></article>').join('')+'</div><button class="primary all" data-start>'+icon('play')+'Сыграть во все три</button><div class="summary">'+clock('Примерно '+fmt(sum(order)))+(allPlayed()?'<button data-finale class="soft">К финалу '+icon('play')+'</button>':'')+'</div></section>');
}
function allPlayed(){return order.every(i=>state.times[i]>0)}
main.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;
 if('finale'in d){cancelRound();return dialogue()}
 if('home'in d||'back'in d)return menu();
 if('game'in d){queue=null;return start(+d.game)}
 if('repeat'in d)return start(id);
 if('start'in d){queue=[...order];total=0;start(queue.shift());return}
 if('next'in d){
   total+=lastTime;
   if(queue.length)return start(queue.shift());
   return complete();
 }
});
function complete(){
 cancelRound();queue=null;
 show('complete','<section class="panel"><div class="bar">'+back+'</div><div class="box result">'+artwork(6)+'<h1>Вот теперь <em>отдыхать!</em></h1><p>Время в играх без пауз между ними</p><div class="big">'+fmt(total)+'</div><div class="controls"><button data-back class="soft">Все игры</button><button class="primary" data-finale>К финалу →</button></div></div></section>');
}
let lastTime=0;
function elapsed(){return (performance.now()-first)/1000}
function start(i){
 cancelRound();id=i;ended=false;tick();const [title,,bg,desc]=games[i];
 show('game','<section class="panel"><div class="bar">'+back+clock('<b id="timer">0 с</b>')+(queue?'<b class="step">Игра '+(i+1)+' из 3</b>':'')+'</div><h1>'+title+'</h1><p>'+desc+'</p><div class="box game" id="game"></div></section>');
 first=performance.now();let previous=0;
 everyFrame(()=>{const now=Math.floor(elapsed());if(now!==previous){$('#timer').textContent=fmt(now);previous=now}});
 [camera,scores,paperwork][i]();
}
function finish(title,comment,pic='',record=Math.ceil(elapsed())){
 if(ended)return;ended=true;cancelRound();tick(760);
 lastTime=Math.max(1,record);state.times[id]=lastTime;persist();
 show('result','<section class="panel"><div class="bar">'+back+clock(fmt(lastTime))+'</div><h1>'+games[id][0]+'</h1><div class="box result">'+(pic||artwork(games[id][4]))+'<h2>'+title+'</h2><p>'+comment+'</p></div><div class="controls">'+'<button class="soft" data-repeat>'+icon('replay')+'Повторить</button><button class="primary" '+(queue?'data-next':allPlayed()?'data-finale':'data-back')+'>'+(queue?queue.length?'Следующая игра':'Узнать время':allPlayed()?'К финалу →':'В меню')+'</button></div></section>');
}
function scores(){
 const schools=[550,612,181,168,171,204,206,222,155,178];
 for(let i=schools.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [schools[i],schools[j]]=[schools[j],schools[i]];
 }
 const stations=[...'АБВГДЕЖЗ'];
 const rows=schools.map(()=>stations.map(()=>3+Math.floor(Math.random()*8)));
 const sums=rows.map(r=>r.reduce((a,b)=>a+b,0));
 const win=sums.indexOf(Math.max(...sums));
 // One clear winner, even when several schools rolled the same total.
 sums.forEach((n,i)=>{
   if(i!==win&&n===sums[win]){
     const j=rows[i].findIndex(x=>x>3);
     if(j>=0){rows[i][j]--;sums[i]--}
     else {rows[win][0]++;sums[win]++}
   }
 });
 const sheet='<div class="sheet scoresheet"><table aria-label="Баллы школ по станциям"><thead><tr><th>Школа</th>'+stations.map(s=>'<th scope="col">'+s+'</th>').join('')+'<th>Итог</th></tr></thead><tbody>'+
   rows.map((row,i)=>'<tr><th scope="row">№ '+schools[i]+'</th>'+row.map(n=>'<td>'+n+'</td>').join('')+'<td>?</td></tr>').join('')+'</tbody></table></div>';
 const avatar=svg('<g fill="black" stroke="none" transform="translate(32 28) scale(184)">'+portraits.Sonya.body+'</g>','0 -62 64 64','class="sonyaFace"');
 $('#game').classList.add('scoreGame');
 $('#game').innerHTML=sheet+'<div class="hint" role="status">Калькулятор у кого-нибудь есть?</div><button class="primary" id="sonya">'+avatar+'<b>Позвать Соню</b><span aria-hidden="true">✦</span></button>';
 const button=$('#sonya'),hint=$('.hint'),lines=Array.from($('#game').querySelectorAll('tbody tr'));
 button.onclick=()=>{
   const time=Math.ceil(elapsed());
   button.disabled=true;
   button.querySelector('b').textContent='Соня считает…';
   hint.textContent='Вера Сергеевна, я уже открыла Excel)';
   lines.forEach((row,i)=>later(()=>{
     row.lastElementChild.textContent=sums[i];
     row.lastElementChild.classList.add('filled');
     if(i%3===0)tick(430+i*42);
   },180+i*105));
   later(()=>{
     lines[win].classList.add('hot');
     button.querySelector('b').textContent='Готово!';
     hint.textContent='Все '+schools.length*stations.length+' оценок на месте)';
   },1240);
   later(()=>finish('Победила школа № '+schools[win]+'!', '«Гениальная вещь! И почему мы только сейчас это придумали?»',$('.scoresheet').outerHTML,time),1870);
 };
}
function camera(){
 const limit=7;
 $('#game').innerHTML='<div class="photoStep" aria-live="polite"><strong></strong><span></span></div><div class="finder"></div><div class="gauge"><i></i></div><div class="hint" role="status"></div><button class="primary full" id="shutter">'+icon('camera')+'Снять</button>';
 const boxes=$('.finder'),gauge=$('.gauge i'),hint=$('.hint'),btn=$('#shutter');
 const scene='<rect width="500" height="270" fill="#a4d8ff"/><circle cx="395" cy="43" r="30" fill="#fff4bc"/>'+
 path('M0 172L90 72L146 130L264 25L365 120L436 68L500 150V270H0Z','#75b8ea','none')+
 path('M204 78L264 25L310 69L280 62L265 78L247 61Z M68 96L90 72L119 102L96 96L87 103Z M400 95L436 68L460 99L436 90L416 101Z',white,'none')+
 path('M0 175Q100 124 246 176T500 146V270H0Z','#e7f7ff','none')+
 path('M0 161Q100 219 293 183T500 192V270H0Z',white,'none')+
 [25,59,438,475].map((x,i)=>group('translate('+x+' 176) scale('+(i===1||i===2?.66:1.08)+')',path('M-4 14V-10H4V14M-34 0L-18 -32H-27L-11 -61H-20L0 -104L20 -61H11L27 -32H18L34 0Z','#389f89','#226980',2))).join('')+
 Array.from({length:31},(_,i)=>dot(i*71%500,i*43%189,1.5+i%3,white)).join('');
 const bounds={left:43,right:457,top:18,bottom:251};
 const target='<path fill="#112e5c59" fill-rule="evenodd" d="M0 0H500V270H0ZM43 18V251H457V18Z"/>'+line('M43 50V18H77M423 18H457V50M43 218V251H77M423 251H457V218',white,5);
 const photos=[];
 let current=0,team,people,timebase,last=-100,attempt,good,blocked,reason,windup;
 function loadGroup(){
   team=teams[current];
   $('.photoStep strong').textContent='Раунд '+(current+1)+' из '+teams.length;
   $('.photoStep span').textContent=team.map(p=>p[1]).join(' · ');
   boxes.innerHTML=svg(scene+'<g class="cast"></g>'+target+'<rect class="border" x="4" y="4" width="492" height="262" rx="17" stroke="#0ba96a" stroke-width="8" fill="none"/>','0 0 500 270','style="stroke:none"');
   $('.cast').innerHTML=team.map(([key,name])=>'<g class="member" data-name="'+name+'"><ellipse cy="101" rx="34" ry="5" fill="#75b4dd" opacity=".35"/><g transform="scale(214)">'+portraits[key].body+'</g></g>').join('');
   people=Array.from(boxes.querySelectorAll('.member'),(el,i)=>{
     const eye=el.querySelector('.pupils'),bb=eye.getBBox();
     return {el,eye,mid:bb.y+bb.height*.5,width:portraits[team[i][0]].ratio*214,closed:false};
   });
   attempt=0;blocked=false;windup=false;btn.disabled=false;
   timebase=performance.now();gauge.style.width='100%';draw(0);
 }
 function draw(t){
   // Two chances in seven seconds. Edge figures enter at different times.
   const period=[3.28,3.10,3.02][current],phase=[.62,.67,.71][current];
   const pass=Math.floor(t/period),cycle=t%period,ready=[];
   const angle=cycle*2*Math.PI/period;
   const winkAt=[2.08,pass % 2 ? 0.88 : 1.00,1.92][current];
   const winkIndex=[[2,1],[1,2],[2,0]][current][pass%2];
   let blink='';
   people.forEach((p,i)=>{
     const edge=[-1,0,0,1][i];
     const offset=59*Math.pow(.5+.5*Math.cos(angle+edge*phase*(pass%2?-1:1)),2);
     const x=101+i*99.33+edge*offset,y=136+Math.sin(t*3.6+i)*2.6;
     const shut=i===winkIndex&&cycle>winkAt&&cycle<winkAt+.34;
     if(shut)blink=team[i][1];
     if(shut!==p.closed){
       p.closed=shut;
       if(shut)p.eye.setAttribute('transform','translate(0 '+p.mid*.88+') scale(1 .12)');
       else p.eye.removeAttribute('transform');
     }
     if(x-p.width/2>=bounds.left&&x+p.width/2<=bounds.right&&!shut)ready.push(i);
     p.el.setAttribute('transform','translate('+x+' '+y+') rotate('+(1.1*Math.sin(t*2.4+i))+')');
   });
   good=ready.length===team.length;
   reason=blink?'Ой, глаза закрыты! Ещё раз)':'Кто-то не поместился. Давайте ещё раз)';
   const msg=good?'Все на месте! Снимайте!':blink?'Глаза открываем))':ready.length+' из 4 в рамке';
   $('.border').style.display=good?'':'none';
   if(hint.textContent!==msg)hint.textContent=msg;
   hint.style.color=good?'#087648':'';
   btn.classList.toggle('ready',good);
 }
 function album(){
   const score=photos.filter(p=>p.ok).length;
   const headline=score===3?'Все 12 попали в кадр!':'Удачных кадров — '+score+' из 3';
   const caption=score===3?'А я-то думала, опять только я в кадр помещусь)':'Остальные снимки назовём «Живой репортаж»))';
   const gallery='<div class="album"><div class="resultPic"></div><div class="photoNames" aria-live="polite"></div><div class="photoTabs">'+photos.map((p,i)=>'<button aria-label="Снимок '+(i+1)+'" data-pic="'+i+'">'+(i+1)+(p.ok?icon('done'):'')+'</button>').join('')+'</div></div>';
   finish(headline,caption,gallery);
   const tabs=document.querySelectorAll('[data-pic]');
   function select(i){
      $('.resultPic').innerHTML=photos[i].image;
      $('.photoNames').textContent=teams[i].map(p=>p[1]).join(' · ');
      tabs.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
   }
   tabs.forEach((b,i)=>b.onclick=()=>select(i));
   select(0);
 }
 function snap(auto=false){
   if(blocked||windup)return;
   attempt++;blocked=true;btn.disabled=true;
   boxes.classList.remove('flash');void boxes.offsetWidth;boxes.classList.add('flash');
   tick(310);
   if(!auto&&!good&&attempt<3){
     hint.textContent=reason;
     later(()=>{draw((performance.now()-timebase)/1000);blocked=false;btn.disabled=false},480);
     return;
   }
   windup=true;
   const shot=svg(scene+$('.cast').outerHTML,'43 18 414 233','style="stroke:none"');
   photos.push({image:shot,ok:good});
   hint.textContent=good?'Снято! Все четверо в кадре)':'Сохраним для закулисья)';
   later(()=>{current++;if(current<teams.length)loadGroup();else album()},670);
 }
 btn.onclick=()=>snap();
 loadGroup();
 everyFrame(()=>{
   const now=performance.now();
   if(blocked||now-last<32)return;
   last=now;
   const t=(now-timebase)/1000;
   gauge.style.width=Math.max(0,100*(1-t/limit))+'%';
   if(t>=limit){draw(limit);snap(true);return}
   draw(t);
 });
}
function paperwork(){
 const notes=['Срочно нужен отчёт!','Заполните журнал','А где подпись?','Дубль отчёта, пожалуйста','Уточните дату','Срочно! Ещё одна таблица','Пришлите в PDF','И в Word тоже'];
 let closed=0,done=false;
 $('#game').innerHTML='<div class="desk">'+artwork(3)+'</div><div class="gauge"><i></i></div><div class="hint" role="status">Закрыто 0 из 8</div>';
 const desk=$('.desk'),hint=$('.hint'),bar=$('.gauge i');
 const slots=[[2,3],[14,36],[5,69],[11,8],[1,41],[14,65],[6,20],[11,53]];
 function add(n){
   let el=document.createElement('button');
   el.className='note';el.style.left=slots[n][0]+'%';el.style.top=slots[n][1]+'%';
   el.innerHTML=notes[n]+icon('close');
   el.onclick=()=>{
    tick(390+n*18);el.remove();closed++;hint.textContent='Закрыто '+closed+' из 8';
    if(n===0){add(3);add(4)}
    if(n===1)add(5);
    if(n===4){add(6);add(7)}
    if(closed===notes.length)confirmClose();
   };
   desk.append(el);
 }
 function confirmClose(){
  if(done)return;done=true;
  const time=Math.min(20,Math.ceil(elapsed()));
  cancelRound();$('#timer').textContent=fmt(time);
  $('#game').innerHTML='<div class="bubble">Вы уверены, что хотите закрыть все уведомления?</div><button class="primary" id="sure">Да!</button>';
  $('#sure').onclick=()=>finish('Закрыто '+closed+' из 8','Ваш ответ необходимо оформить в виде отчёта. В двух экземплярах))','',time);
 }
 [0,1,2].forEach(add);
 everyFrame(()=>{if(!done){bar.style.width=Math.max(0,100-elapsed()*5)+'%';if(elapsed()>=20)confirmClose()}});
}
return {menu,stop(){cancelRound();queue=null;main.innerHTML=''}};

})();