// The illustrated table uses the same twelve SVG characters as the camera game.
function dinner(){
 const t=(x,y,s,k=1,r=0)=>group('translate('+x+' '+y+') rotate('+r+') scale('+k+')',s);
 const oval=(x,y,a,b,c,edge='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'"/>';
 const lots=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const part=(n,s)=>'<g data-at="'+n+'">'+s+'</g>';
 const navy='#192f55',forest='#126456',gold='#ffcf4e',milk='#fff3d2',cherry='#d92e40';
 const light=(x,y,r)=>t(x,y,'<g class="lit" style="animation-delay:-'+x%9/10+'s">'+dot(0,0,24,'url(#beam)')+dot(0,0,5,'#fff7b5')+'</g>',r);
 const defs='<defs>'+
 '<linearGradient id="night" x2="0" y2="1"><stop stop-color="#183467"/><stop offset="1" stop-color="#689ed0"/></linearGradient>'+
 '<linearGradient id="floor" x2="0" y2="1"><stop stop-color="#db9c65"/><stop offset="1" stop-color="#a95739"/></linearGradient>'+
 '<radialGradient id="beam"><stop stop-color="#fffdb5"/><stop offset="1" stop-color="#ffbd2d" stop-opacity="0"/></radialGradient>'+
 '<pattern id="tartan" width="54" height="54" patternUnits="userSpaceOnUse"><rect width="54" height="54" fill="#c83343"/><path d="M16 0v54M0 16h54" stroke="#ff9a7e" stroke-width="19" opacity=".25"/><path d="M37 0v54M0 37h54" stroke="#8d1b39" stroke-width="8" opacity=".55"/><path d="M44 0v54M0 44h54" stroke="#ffcf7f" stroke-width="1.4"/></pattern></defs>';
 function fir(x,y,k){
  let a=round(-9,-20,18,35,3,'#88472e');
  for(let i=0;i<4;i++)a+=t(0,-i*35,path('M0 -100Q28 -40 68 -12Q72 1 42 -3Q22 8 0 1Q-20 8 -40 -3Q-75 1 -68 -12Q-27 -43 0 -100Z',['#075054','#117166','#188267','#21957d'][i],'#123757',3)+line('M-57 -14Q-4 12 49 -27','#eabb61',2)+lots(4,j=>dot(j*24-37,Math.cos(j+i)*8-14,5,[gold,'#f75a55','#fdf2db'][(i+j)%3])),1-i*.125);
  return t(x,y,a+star(0,-171,.77),k);
 }
 let room=round(0,0,920,780,0,'#f4c488')+round(0,0,920,339,0,'url(#night)')+
 lots(90,i=>dot(i*109%920,(i*49+9)%239,1.1+i%3,'#e4f6ff'))+
 lots(15,i=>t(i*67,285-(i%4)*25,round(-33,0,65,190,1,'#214776')+path('M-41 1L-4 -34L40 1Z','#e0f1ff','#6487b5',3)+lots(4,j=>round(-23+27*(j%2),16+Math.floor(j/2)*36,15,22,2,(i+j)%3?'#ffdf83':'#5975a1'))))+
 [152,460,768].map(x=>round(x-7,0,14,340,0,'#f8e1bf')+round(x+6,0,5,340,0,'#b66040')).join('')+
 round(0,300,920,20,3,'#fff4d3')+round(0,320,920,86,0,'#c9754b')+round(0,406,920,375,0,'url(#floor)')+
 lots(13,i=>line('M'+(300+i*26)+' 406L'+(i*160-500)+' 790','#884731',2)).replace(/^/,'<g opacity=".21">')+'</g>'+
 fir(36,380,1.9)+fir(886,372,1.92)+fir(157,356,1.13)+fir(763,350,1.14)+
 lots(3,i=>t(i*307,0,line('M0 -14Q153 81 307 -14','#143a4d',5)+lots(11,j=>{
   const u=(j+.5)/11, y=-14+190*u*(1-u);
   return t(307*u,y,line('M0 0V10','#143a4d',3)+oval(0,14,5.5,8,[gold,'#ff635d','#a0f1db','#ffdd8c'][j%4]));
 })))+lots(12,i=>twinkle(22+i*81,56+i*51%152,.51+(i%2)*.52,'#ffe8a7'));
 // Vera in her red cardigan, turned towards Sonya.
 function vera(){
  return '<image x="294" y="34" width="188" height="196" preserveAspectRatio="xMidYMid meet" href="vera-table.png"/>';
 }
 function cast(id,x,y,h,angle=0){
  return '<g data-guest="'+id+'">'+t(x,y+h*.5,t(0,0,portraits[id].body,h),1,angle)+'</g>';
 }
 const upper=cast('Katya',245,51,350,-2)+cast('Artyom',684,49,362,2)+'<g data-guest="Vera">'+vera()+'</g>'+cast('Sonya',537,25,396);
 const top=part(1,'<clipPath id="topRow"><rect width="920" height="224"/></clipPath><g clip-path="url(#topRow)">'+upper+'</g>');
 const edge='M192 215H728Q744 215 750 234L841 685Q845 704 820 704H100Q75 704 79 685L170 234Q174 215 192 215Z';
 const table=part(1,path('M87 676H836V780H87Z','#985134',navy,5)+path(edge,'#f2b465','#592f2b',6)+lots(7,i=>line('M'+(185+i*90)+' 230L'+(106+i*116)+' 686','#d58d49',2)));
 const fabric=part(2,path('M87 686H837V780H87Z','#921d36','none')+path(edge,'url(#tartan)','#7f2035',4)+
 path('M382 216H538L591 703H329Z','#ffefc7','#f6c358',3)+
 line('M390 218L341 702M530 218L579 702','#c3613f',3)+
 lots(17,i=>twinkle(417+(i%3)*46,237+i*27,.75,'#e7b766'))+
 lots(29,i=>oval(108+i*25,700,12,8,'#fff1cf')));
 const side=(id,x,y,size,sign=1)=>{
  const end=y+size*.57;
  return '<g clip-path="url(#cut'+id+')"><defs><clipPath id="cut'+id+'"><rect x="0" y="0" width="920" height="'+end+'" rx="68"/></clipPath></defs>'+
  round(x-59,y+74,118,145,34,'#95412d')+round(x-53,y+80,106,148,28,'#f3ae49')+cast(id,x,y,size,sign*4)+
  t(x,end-4,path('M-68 -21Q-68 -9 -53 -8H55Q70 -8 68 -21L68 8H-68Z','#843c29','#5d3029',2))+'</g>';
 };
 const sides=part(2,side('Dunya',117,162,368)+side('Kristina',803,161,369,-1))+
 part(3,side('Slava',96,318,382)+side('Vadim',824,316,388,-1))+
 part(4,side('Amina',79,477,416)+side('Mira',840,475,400,-1));
 const front=part(5,cast('Kolya',252,619,401,1)+cast('Asadbek',397,627,391)+cast('Selin',665,618,402,-1));
 const saucer=(a,b)=>oval(0,6,a+2,b,'#771e3460')+oval(0,0,a,b,'#e2ebee',navy,2.7)+oval(0,-3,a-1,b-1,'#fffcf3')+oval(0,-3,a*.86,b*.8,'none','#3687ad',2.2)+oval(0,-3,a*.72,b*.68,'#d5edfa');
 const place=(x,y,k)=>'<g data-place="true">'+t(x,y,saucer(43,26)+path('M-18 7L-8 -17L18 1Z',forest,forest,3)+dot(0,0,4,gold)+
 line('M-53 16V-7M-58 -17V-8Q-53 -2 -48 -8V-17M-53 -17V-7M53 16V-17Q45 -15 48 -1L53 1','#682c39',6)+
 line('M-53 16V-7M-58 -17V-8Q-53 -2 -48 -8V-17M-53 -17V-7M53 16V-17Q45 -15 48 -1L53 1','#f1f9ff',3),k)+'</g>';
 // Four settings on each end and three on each side, leaving a spare place in front.
 const plates=part(3,[253,390,530,667].map(x=>place(x,247,.82)).join('')+
   [[241,323],[221,419],[202,516]].map(([x,y])=>place(x,y,.77)+place(920-x,y,.77)).join('')+
   [252,390,530,668].map(x=>place(x,584,.94)).join(''));
 const fruit=(x,y)=>t(x,y,oval(0,1,21,18,'#eb6915','#913b25',2.5)+oval(1,-3,19,13,'#ffa624')+oval(-7,-7,6,3,'#ffe093')+path('M0 -12Q2 -26 18 -23Q13 -12 0 -12',forest,'#174438',1.5));
 const oranges=part(4,t(349,336,saucer(69,37)+fruit(-34,-13)+fruit(0,-21)+fruit(34,-15)+fruit(-20,3)+fruit(18,3)+fruit(-4,-34),.74));
 const cube=(x,y,i)=>t(x,y,round(-4,-4,9,9,2,['#699936','#ff9038','#fffdf3','#cd7166','#8fbd42','#eecc76'][i%6]),1,i*59);
 const salad=part(5,t(571,336,oval(0,10,71,25,'#862b46')+path('M-68 -19Q-60 31 0 30Q58 29 68 -19Z','#46a7c3',navy,3)+line('M-59 1Q0 38 59 1','#f3faff',6)+oval(0,-19,68,28,milk,navy,3)+oval(0,-20,62,25,'#ebcf83')+
 lots(112,i=>cube(Math.sin(i*2.4)*57*Math.sqrt(i/112),-21+Math.cos(i*2.4)*22*Math.sqrt(i/112),i))+
 oval(0,-28,17,11,white)+oval(0,-28,10,7,gold)+path('M0 -37Q-22 -41 -21 -57Q-1 -55 0 -37Q9 -57 23 -53Q20 -37 0 -37',forest,'#2a7848',1.4),.74));
 const sandwich=(x,y,r)=>t(x,y,round(-27,-11,54,29,10,'#a75d2a')+round(-27,-16,54,28,9,'#ffd68b')+round(-23,-14,46,22,8,milk)+lots(12,i=>dot(-15+i%4*10,-10+Math.floor(i/4)*6,4,i%3?'#f74b21':'#ff9037'))+oval(16,-10,8,5,'#4a8b4b'),1,r);
 const bread=part(6,t(319,489,saucer(77,43)+sandwich(-27,-19,-22)+sandwich(27,-15,20)+sandwich(-26,9,9)+sandwich(24,9,-16),.73));
 const juice=(x,y)=>t(x,y,path('M-17 -22H17L14 21Q0 29 -14 21Z','#ebffff',navy,2.6)+path('M-14 -11H14L11 19Q0 25 -11 19Z','#ff8822','none')+oval(0,-10,14,5,'#ffc449')+oval(0,-22,17,5,'#d2f3fa',navy,2.2)+line('M-9 -10L-7 13',white,3)+line('M3 -18L9 -35L21 -39','#046d6f',3),.76);
 const drinks=part(7,juice(321,257)+juice(599,257)+juice(238,374)+juice(682,374)+
  juice(320,417)+juice(386,534)+juice(534,534)+t(598,416,
 line('M14 -37C54 -52 54 0 24 1',navy,12)+line('M14 -37C54 -52 54 0 24 1','#ecffff',7)+
 path('M-34 -56L21 -56L18 -30Q40 26 16 30H-16Q-41 27 -21 -30Z','#d6f5ff',navy,3)+path('M-19 -25Q0 -21 17 -25Q36 27 11 27H-7Q-34 27 -19 -25Z','#ff9b1d','none')+oval(0,-24,18,6,'#ffcf3b')+oval(4,6,15,14,'#ffc755','#ffea8f',3)+line('M4 -7V18M-8 6H16M-4 -3L13 15M-4 15L13 -3','#ffeab2',2)+line('M-12 -44L-17 3',white,4),.74));
 const sweet=(x,y,c,r)=>t(x,y,path('M-23 -10L-12 0L-23 11ZM23 -10L12 0L23 11Z',gold,'#a86a27',2)+oval(0,0,15,10,c,navy,1.8)+line('M-6 -7L-2 8M2 -8L6 8',milk,3),1,r);
 const sweets=part(8,t(601,489,saucer(69,38)+lots(6,i=>sweet((i%3-1)*35,-19+Math.floor(i/3)*24,[cherry,'#217bbc',forest,'#9755c8'][i%4],i*23-50))+sweet(0,-28,cherry,14),.78));
 const cake=part(9,t(460,445,saucer(100,55)+path('M-79 -50H79V0C79 50 -79 50 -79 0Z','#9b4c30','#612c25',3)+line('M-77 -24C-77 24 77 24 77 -24','#ffe2ae',10)+
 path('M-80 -57V-35Q-77 -15 -69 -18T-55 -13Q-44 8 -32 -8Q-25 -15 -18 -6Q-8 10 2 -1Q11 -14 17 -5Q28 17 39 -6T58 -20Q76 -3 80 -33V-57Z','#fff1cc','#9e5435',2)+
 oval(0,-54,81,36,'#fffbed','#803b30',3)+lots(15,i=>{
  const x=68*Math.cos(i*.419),y=-56+26*Math.sin(i*.419);
  return dot(x,y,9,i%2?'#fff4dd':'#ca213c')+dot(x-2,y-3,3,i%2?'#ffe1ab':'#ff8991');
 })+'<text x="0" y="-45" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="700" font-size="33" fill="#ad2442">2027</text>'+
 [-22,0,22].map((x,i)=>t(x,-81,round(-4,-31,8,33,2,['#478ceb',cherry,'#199174'][i])+line('M-3 -25l6 5m-6 5 6 5','#fff',2)+path('M0 -33Q-10 -36 0 -53Q11 -36 0 -33','#ffd64b','#ef8922',1.6)+light(0,-40,.85))).join(''),.88));
 const glow=part(10,lots(3,i=>lots(11,j=>{const u=(j+.5)/11;return light(i*307+307*u,190*u*(1-u),.94)}))+
 lots(16,i=>twinkle((i<8?19:901)+Math.sin(i*3)*9,69+i%8*82,.54+i%3*.17,'#fff0a2'))+
 t(470,72,path('M0 12C-35 -9 -10 -28 0 -13C12 -28 35 -9 0 12Z','#ff5963','#fff7e9',3)));
 return '<svg viewBox="0 0 920 780" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="Новогодний стол ЦМ. 14 мест. Во главе стола рядом Вера Сергеевна и Соня." stroke-linecap="round" stroke-linejoin="round">'+defs+room+top+table+fabric+plates+oranges+salad+drinks+cake+bread+sweets+sides+front+glow+'</svg>';
}
