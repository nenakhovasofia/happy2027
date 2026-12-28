const svg=(content,v='0 0 24 24',attr='')=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+v+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" '+attr+'>'+content+'</svg>';
const marks={
 heart:'<path d="M20.5 5.7c-2.5-2.6-6.2-2.1-8.5.6-2.6-2.9-6.1-3-8.5-.6-3 3.1-1.4 7 1.5 9.6l7 6 7-6c2.9-2.6 4.5-6.5 1.5-9.6Z"/>',
 time:'<circle r="9" cx="12" cy="12"/><path d="M12 6v6l4 2"/>',
 play:'<path fill="currentColor" d="M6 4.7q0-2 2-1l13 7.3q1.5 1 0 2L8 20.3q-2 1-2-1Z" stroke="none"/>',
 replay:'<path d="M3 5v6h6M4 10a8.2 8.2 0 1 1 2 8"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 off:'<path d="M3 9h4l5-4v14l-5-4H3Z M16 10l5 5m0-5-5 5"/>',
 on:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 6q6 6 0 12"/>',
 done:'<path d="m4 13 5 5L20 6"/>',
 camera:'<path d="M8 7l2-3h4l2 3h4q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/>',
 flake:Array.from({length:6},(_,i)=>'<path transform="rotate('+60*i+' 12 12)" stroke-width="1.5" d="M12 12V1M9 3.5 12 6l3-2.5"/>').join('')
};
const icon=name=>svg(marks[name]);
const ink='#1b365b';
const round=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const path=(d,c='none',s=ink,w=3)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const group=(tr,s)=>'<g transform="'+tr+'">'+s+'</g>';
const twinkle=(x,y,k,c='#ffc52d')=>group('translate('+x+' '+y+') scale('+k+')',path('M0 -13Q2 -2 10 0Q2 2 0 13Q-2 2 -10 0Q-2 -2 0 -13',c,c,2));
const star=(x,y,k,angle=0)=>group('translate('+x+' '+y+') rotate('+angle+') scale('+k+')',path('M0 -21L6 -8L21 -6L11 4L13 19L0 12L-13 19L-11 4L-21 -6L-6 -8Z','#ffca31')+path('M-8 -2L-4 -3L-1 -9','none','#fff7c4',3));
const white='#fff',red='#ff5554',blue='#4289ff';
const line=(d,c,w)=>path(d,'none',c,w);
function child(skin,hair,coat,hat,jump=0,blind=false,style=0){
 let legs=jump?'M-9 16L-24 32L-42 22M9 16L23 34L42 21':'M-9 16L-11 44M9 16L10 44';
 let arms=jump?'M-15 0L-42 -29M15 0L42 -29':'M-15 0L-24 21M15 0L24 21';
 let eyes=blind?line('M-15 -24q4 -5 8 0M7 -24q4 -5 8 0',ink,2.8):'<g stroke="none">'+dot(-11,-24,2.6,ink)+dot(11,-24,2.6,ink)+'</g>';
 return line(legs,ink,15)+line(legs,'#476bb2',9)+
 [-1,1].map(sign=>group('scale('+sign+' 1)'+(jump?' translate(42 20) rotate(-46)':' translate(11 44)'),round(-6,-5,18,11,5,'#fff'))).join('')+
 (style===1?path('M-26 -33Q-43 2 -52 0Q-27 21 -5 0L6 -14',hair):'')+
 line(arms,ink,15)+line(arms,coat,10)+dot(jump?-43:-24,jump?-30:21,7,hat)+dot(jump?43:24,jump?-30:21,7,hat)+
 path('M-15 -5L-20 17Q0 26 20 17L15 -5Z',coat)+line('M0 0v17',ink,2)+round(-20,-11,40,13,6,hat)+
 dot(0,-29,28,hair)+dot(0,-27,24,skin)+
 path('M-25 -28Q-14 -28 -8 -42Q5 -29 25 -32Q23 -51 0 -53Q-22 -51 -25 -28Z',hair)+
 eyes+line('M-4 -17Q0 -12 4 -17',ink,2.5)+line('M-17 -18h3M14 -18h3','#f18981',3.5)+
 path('M-26 -43C-23 -77 23 -77 26 -43Z',hat)+dot(1,-68,8,white)+round(-29,-49,58,12,5,white)+line('M-12 -57l2 -2M-3 -60l1 -1','#ffffff99',3);
}
const hero=(h=1,b=false)=>child('#ffcfaa','#704232','#358bfa','#ff5554',h,b,1);
function artwork(i){
 let art;
 if(i===0) art=group('rotate(-9 100 70)',
 round(46,34,22,12,4,red)+path('M68 47L78 28H119L129 47Z','#4872ad')+round(31,42,138,80,16,'#3568b5')+round(31,38,138,77,15,'#69b3ff')+
 path('M31 65V53Q31 38 46 38H154Q169 38 169 53V65Z',white)+round(43,50,17,8,3,'#ffc531')+round(133,45,24,12,3,'#c5efff')+
 dot(100,80,37,'#3062a8')+dot(100,77,36,white)+dot(100,77,28,'#304980')+dot(100,77,21,'#508ef5')+dot(102,79,13,'#203a67')+'<g stroke="none">'+dot(91,68,7,white)+dot(111,85,3,white)+'</g>'+line('M40 77v17M47 77v17','#3573c8',3))
 +twinkle(161,20,.95)+twinkle(180,35,.56)+line('M21 65l-10 -4M23 55l-7 -8','#337ce2',4);
 if(i===1)art=group('rotate(8 100 70)',round(43,26,116,102,13,'#ffc4b4')+round(41,21,116,100,12,white)+
 path('M41 51V33Q41 21 53 21H145Q157 21 157 33V51Z',red)+[64,99,134].map(x=>round(x,11,8,24,4,'#b7d7ff')).join('')+
 [65,93,121].map(x=>[63,90].map(y=>round(x-5,y,19,14,4,'#dde9fa')).join('')).join('')+star(101,85,1.27,-11))
 +twinkle(22,44,.72)+twinkle(172,97,.85)+line('M168 41l9 -8M174 49l12 -2','#ff6e61',4);
 if(i===2)art=group('translate(101 84) rotate(-10) scale(1.02)',hero())+
 star(31,58,.59,-14)+star(163,28,.5,15)+line('M30 100l14 -8M42 114l9 -12M157 70l12 7M159 60l16 1','#9b72e5',4)+twinkle(146,112,.72,'#a980ef');
 if(i===3)art=group('rotate(-8 91 79)',round(47,24,107,103,7,'#a3c4f5')+round(40,18,111,104,7,'#fff')+
 line('M56 43h67M56 60h78M56 76h67M56 92h38','#a9c8ec',6)+round(71,10,46,17,5,'#fdbb37'))+
 group('rotate(11 134 97)',round(88,81,88,40,8,'#fff7ef')+round(88,77,88,35,8,red)+line('M100 88h51','#ffb9ad',4)+path('M116 77C130 65 106 45 130 43C155 41 135 65 148 77Z','#f83f4d')+line('M126 53l2 -2','#ffa597',4))+
 dot(161,31,18,red)+line('M161 22v10M161 39v.1',white,4)+twinkle(23,62,.7);
 if(i===4)art=group('rotate(-12 88 76)',round(34,22,113,99,6,white)+round(43,31,95,70,3,'#98daff')+path('M43 93L71 56L97 77L116 54L138 79V101H43Z','#4dbe93')+dot(95,47,9,'#ffd163'))+
 group('rotate(-6 123 76)',line('M139 87l32 35',ink,21)+line('M139 87l32 35','#567fff',14)+dot(118,67,38,'#268bee')+dot(118,67,30,'#ccf5ff')+path('M95 85L113 65L124 77L136 65L147 74Q139 96 118 97Q101 97 95 85Z','#76dd99')+line('M99 58Q103 46 118 45',white,6))+
 twinkle(158,22,.84)+twinkle(23,42,.5);
 if(i===5)art=group('rotate(5 95 77)',round(36,24,125,102,10,'#6abf9f')+round(34,18,125,102,10,white)+path('M34 44V28Q34 18 44 18H149Q159 18 159 28V44Z','#14b785')+line('M47 31h40',white,4)+
 line('M50 59H143M50 80H143M50 101H143M78 53V108M111 53V108','#a1cdcc',3)+round(44,71,46,34,6,'#20ba84')+line('M57 88h19M66 79v18',white,4))+
 group('rotate(33 142 75)',round(132,13,21,94,5,'#ffcc3e')+round(132,12,21,21,5,'#ff8b88')+path('M132 102H153L143 126Z','#ffe9bd')+line('M142 42v49','#fff29f',4)+line('M140 120h5',ink,4))+twinkle(20,58,.75)+twinkle(177,98,.61);
 if(i===6)art=group('rotate(-6 100 78)',path('M134 60C192 38 192 116 134 106L132 91C169 99 168 64 136 76Z','#ff7963')+path('M44 50H146L139 101Q136 122 117 124H74Q54 124 51 103Z','#ff6158')+path('M53 102Q66 119 114 110Q128 108 140 89L138 105Q133 123 116 123H76Q59 122 53 102Z','#ed454c','none')+
 '<ellipse cx="95" cy="50" rx="51" ry="12" fill="#fff3d8"/><ellipse cx="95" cy="53" rx="40" ry="7" fill="#996043"/>'+
 path('M96 100C54 77 91 64 96 80C105 63 134 79 96 100Z',white,white)+line('M60 70l2 19','#ffb4a2',5))+
 line('M74 32Q80 25 74 18M96 30C107 19 87 19 98 7M118 32Q126 25 120 18','#629bd9',4)+twinkle(24,60,.65)+twinkle(158,31,.9);
 return svg('<ellipse cx="100" cy="129" rx="64" ry="6" fill="#244971" opacity=".11" stroke="none"/><g stroke="'+ink+'" stroke-width="3.4">'+art+'</g>','0 0 200 140','class="art"');
}
function pine(){
 let b='';
 function shoot(x,y,a,k){
   let t=line('M-30 0H182','#16695e',7);
   for(let i=0;i<18;i++){
    for(const d of [-1,1]){
     let h=d*(44+Math.cos(i*7)*5-i*.98);
     t+=line('M'+i*10+' 0q21 '+h*.35+' '+(43-i*.68)+' '+h,['#0c816d','#2ca881','#087966','#5bbf94'][i%4],6.3);
    }
   }
   b+=group('translate('+x+' '+y+') rotate('+a+') scale('+k+')',t);
 }
 shoot(0,221,-71,.91);shoot(-8,228,-42,1.1);shoot(-3,250,-10,1);shoot(0,247,26,.93);shoot(-18,222,58,1.08);shoot(-10,265,76,.69);
 for(let [x,y] of [[91,195],[120,201],[100,221],[32,115],[52,133],[40,305],[67,312],[48,333]]) b+=dot(x,y,14,'#fd515a')+dot(x-4,y-5,4,'#ffb9b4');
 return svg(b,'0 0 250 490');
}
const gameSky=document.getElementById('sky');
gameSky.innerHTML='<div class="pine">'+pine()+'</div><div class="pine right">'+pine()+'</div>'+
svg('<path fill="#d2e9ff" d="M0 17Q145 13 380 70T913 60Q1210 6 1400 29V160H0Z"/><path fill="#fff" d="M0 44Q165 35 374 89T960 82Q1270 8 1400 60V160H0Z"/>','0 0 1400 150','class="snow" preserveAspectRatio="none" stroke="none"')+
Array.from({length:85},(_,i)=>'<i style="left:'+(i*31.819%100)+'%;top:'+(i*73.629%100)+'%;width:'+(3+i%6)+'px"></i>').join('')+
[[8,20,52],[86,14,39],[13,79,46],[89,83,56],[29,9,28],[74,91,27],[96,31,30],[4,67,31],[19,17,22],[79,13,23],[93,71,19],[6,33,18],[31,91,24],[67,8,15]].map(([x,y,k],i)=>'<span style="left:'+x+'%;top:'+y+'%;width:'+k+'px;transform:rotate('+(i<8?i*16:0)+'deg)">'+(i<8?icon('flake'):svg(twinkle(14,14,1),'0 0 28 28'))+'</span>').join('');
