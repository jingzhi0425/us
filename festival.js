/* 马来西亚节日装饰：按马来西亚日期自动更换，平日不显示。
   预览：网址后面加 ?festival=xmas（名字见下面 THEMES），加 ?festival=none 看平日的样子。
   情侣版和朋友版各放一份，改了要两边一起更新。 */
(function(){
'use strict';

/* 每年日期不同的节日。回历节日以官方公布为准，可能差一天。
   2028、2029 的大宝森节和 2028 的屠妖节各处说法不一，等官方公布后再补。 */
var DATES={
  thaipusam:['2027-01-22','2030-02-17'],
  cny:['2027-02-06','2028-01-26','2029-02-13','2030-02-03'],
  yuanxiao:['2027-02-20','2028-02-09','2029-02-27','2030-02-17'],
  raya:['2027-03-10','2028-02-27','2029-02-15','2030-02-05'],
  haji:['2027-05-17','2028-05-05','2029-04-24','2030-04-14'],
  wesak:['2027-05-20','2028-05-09','2029-05-27','2030-05-16'],
  muharram:['2027-06-06','2028-05-25','2029-05-15','2030-05-04'],
  duanwu:['2027-06-09','2028-05-28','2029-06-16','2030-06-05'],
  qixi:['2027-08-08','2028-08-26','2029-08-16','2030-08-05'],
  maulid:['2027-08-15','2028-08-03','2029-07-24','2030-07-13'],
  midautumn:['2027-09-15','2028-10-03','2029-09-22','2030-09-12'],
  deepavali:['2027-10-28','2029-11-04','2030-10-25'],
  dongzhi:['2026-12-22','2027-12-22','2028-12-21','2029-12-22','2030-12-22']
};
/* 每年固定的节日：月-日 */
var FIXED={newyear:['01-01'],valentine:['02-14'],harvest:['05-30','06-01'],merdeka:['08-31'],malaysia:['09-16'],xmas:['12-25']};
/* 提前几天开始、之后留几天 */
var SPAN={newyear:[3,1],thaipusam:[2,1],cny:[14,12],yuanxiao:[1,0],valentine:[2,0],raya:[3,14],haji:[2,3],wesak:[3,1],harvest:[0,1],muharram:[1,1],duanwu:[5,0],qixi:[2,0],maulid:[1,1],merdeka:[7,2],malaysia:[1,1],midautumn:[7,0],deepavali:[10,3],dongzhi:[0,0],xmas:[15,1]};

/* 颜色：bg 背景 card 卡片 ink 文字 soft 次要文字 line 细线 acc 按钮 on 按钮文字 */
function v(bg,card,ink,soft,line,acc,on){return {bg:bg,card:card,ink:ink,soft:soft,line:line,acc:acc,on:on}}
var G='#DDB95F';
var THEMES={
  newyear:{wish:'新年快乐',c:v('#13152B','#1F2242','#F3F1F8','#B6B8D4','#363A62','#E6C36A','#1B1A2A'),items:[['burst','#E6C36A'],['star','#F3F1F8'],['burst','#8FA2F0'],['star','#E6C36A'],['burst','#E88FA6']],fall:['confetti','#E6C36A','#8FA2F0','#E88FA6']},
  thaipusam:{wish:'大宝森节平安',c:v('#0C4350','#14535F','#FBF1DC','#B5D2D3','#2C6B77','#F0B540','#143238'),items:[['feather'],['marigold','#F08A24'],['feather'],['marigold','#F6C33B']],fall:['petal','#F6C33B','#F08A24']},
  cny:{wish:'新年快乐，万事如意',scene:'clouds',c:v('#7A0F14','#8E171B','#FFF0DA','#F0C3AC','#A83A36','#F0C255','#4A0A0A'),items:[['lantern','#E2402F'],['blossom','#F7B7B2'],['lantern','#E2402F'],['fu'],['blossom','#FBE0D4']],fall:['petal','#F7B7B2','#FBE0D4','#F0C255']},
  yuanxiao:{wish:'元宵节快乐',scene:'town',c:v('#4A0F1C','#5E1826','#FFF0DA','#E6BDB4','#833040','#F0C255','#4A0A0A'),items:[['lantern','#E2402F'],['paper','#F0C255'],['lantern','#E8743B'],['bowl'],['paper','#F7B7B2']],fall:['glow','#FFD27A']},
  valentine:{wish:'情人节快乐',c:v('#F9E6E9','#FFFFFF','#45121F','#7E4C59','#EBC6CD','#B01E3E','#FFFFFF'),items:[['heart','#C92A4B'],['heart','#F0A0B0'],['blossom','#E8778D'],['heart','#8E1733']],fall:['petal','#E8778D','#F0A0B0']},
  raya:{wish:'开斋节快乐，Selamat Hari Raya',c:v('#0A4F48','#13605A','#F6F4E2','#B7D6CB','#2B7971','#E7C767','#12352F'),items:[['ketupat'],['crescent',G],['fanous',G],['ketupat'],['star8',G]],fall:['glow','#F6DF97']},
  haji:{wish:'Selamat Hari Raya Aidiladha',c:v('#1B3A57','#254A6B','#F4F1E4','#B9CBDB','#3D6384','#E2C46D','#16293B'),items:[['crescent',G],['fanous',G],['star8','#F4F1E4'],['fanous',G]],fall:['glow','#F6DF97']},
  muharram:{wish:'Salam Maal Hijrah',c:v('#223B52','#2D4A65','#F4F1E4','#BACADA','#44637F','#E2C46D','#16293B'),items:[['crescent',G],['star8','#F4F1E4'],['star8',G]],fall:['glow','#F6DF97']},
  maulid:{wish:'Salam Maulidur Rasul',c:v('#17473F','#21574E','#F4F1E4','#B8D2C8','#3A7066','#E2C46D','#12332D'),items:[['fanous',G],['star8','#F4F1E4'],['crescent',G]],fall:['glow','#F6DF97']},
  wesak:{wish:'卫塞节吉祥',c:v('#FAF1DA','#FFFFFF','#43341A','#75643F','#E6D7B0','#8F5A1C','#FFFFFF'),items:[['lotus','#E58FA5'],['paper','#F2B84B'],['lotus','#F0B3C1'],['paper','#E58FA5']],fall:['petal','#F0B3C1','#F2D28B']},
  harvest:{wish:'丰收节快乐',c:v('#2E3A1E','#3B4928','#F7F0D8','#C9CFAE','#56663D','#E3B649','#28311A'),items:[['padi',G],['marigold','#E3B649'],['padi','#EBCF86'],['marigold','#C8553A']],fall:['petal','#E3B649','#EBCF86']},
  duanwu:{wish:'端午安康',scene:'boat',c:v('#E5EFE2','#FFFFFF','#1C3828','#4B6A57','#C3D6C2','#2A6643','#FFFFFF'),items:[['zongzi'],['leaf','#4E9466'],['zongzi'],['leaf','#2A6643']],fall:['petal','#86B895','#4E9466']},
  qixi:{wish:'七夕快乐',scene:'bridge',c:v('#262048','#342D5E','#F5EFFA','#BFB5DA','#4C4379','#F0A9BC','#33173A'),items:[['star','#F5EFFA'],['heart','#F0A9BC'],['star','#F0D68A'],['star','#BFB5DA']],fall:['glow','#F5EFFA']},
  merdeka:{wish:'Selamat Hari Merdeka',garland:'bunting',c:v('#12245A','#1D3270','#FFFFFF','#BCC7E8','#384E92','#FFD42A','#12245A'),items:[['hibiscus'],['star14','#FFD42A'],['hibiscus'],['star14','#FFFFFF']],fall:['confetti','#D8262C','#FFFFFF','#FFD42A']},
  midautumn:{wish:'中秋快乐',scene:'moon',c:v('#1B2142','#282F57','#FCF0D3','#B9BCD8','#40487A','#F0C76B','#22264A'),items:[['lantern','#E8743B'],['moon'],['paper','#F0C76B'],['lantern','#D9483B']],fall:['glow','#F6DC97']},
  deepavali:{wish:'屠妖节快乐',c:v('#37144D','#48205F','#FFF1DC','#D8BDE0','#673A80','#F4A72C','#35124A'),items:[['diya'],['marigold','#F08A24'],['marigold','#F6C33B'],['diya'],['marigold','#E0457B']],fall:['glow','#FFC65C']},
  dongzhi:{wish:'冬至快乐，记得吃汤圆',scene:'town',c:v('#F7E9E4','#FFFFFF','#482521','#7D5750','#E8CBC3','#A83B2E','#FFFFFF'),items:[['bowl'],['blossom','#E58A86'],['bowl'],['blossom','#F0B8B0']],fall:['snow','#FFFFFF','#F0B8B0']},
  xmas:{wish:'圣诞快乐',garland:'pine',c:v('#0F3329','#184338','#F6F2E6','#B6CCBF','#2F5D4E','#DDB95F','#17291F'),items:[['ball','#C8382F'],['star',G],['bell',G],['ball',G],['snowflake','#F6F2E6'],['ball','#F0E8D6']],fall:['snow','#FFFFFF']}
};
THEMES.malaysia={};for(var k in THEMES.merdeka)THEMES.malaysia[k]=THEMES.merdeka[k];THEMES.malaysia.wish='Selamat Hari Malaysia';

/* ===== 今天是哪个节日：华人节日优先，其次是正日，再来选时间最短的 ===== */
var CHINESE=['cny','yuanxiao','duanwu','qixi','midautumn','dongzhi'];
function find(now){
  var t=Math.floor((now+288e5)/864e5),y=new Date(t*864e5).getUTCFullYear(),best=null,score=1e9;
  function test(id,s){
    var d=Date.parse(s+'T00:00:00Z')/864e5,p=SPAN[id],n=t-d;
    if(n<-p[0]||n>p[1])return;
    var q=(CHINESE.indexOf(id)<0?5000:0)+(n===0?0:1000)+p[0]+p[1];
    if(q<score){score=q;best=id}
  }
  for(var id in DATES)DATES[id].forEach(function(s){test(id,s)});
  for(var f in FIXED)FIXED[f].forEach(function(s){[y-1,y,y+1].forEach(function(z){test(f,z+'-'+s)})});
  return best;
}
window.festivalOn=function(s){return find(Date.parse(s+'T04:00:00Z'))};

var ask=/[?&]festival=([a-z]+)/.exec(location.search);
var name=ask?ask[1]:find(Date.now()),T=THEMES[name];
if(!T)return;
/* 春节和开斋节撞在一起（2029、2030 年）：两个一起庆祝 */
if(name==='cny'&&!ask){var td=(Date.now()+288e5)/864e5;DATES.raya.forEach(function(s){var n=Math.floor(td)-Date.parse(s+'T00:00:00Z')/864e5;if(n>=-3&&n<=14&&T.items.length<6){T.wish='新年快乐，Selamat Hari Raya';T.items.push(['ketupat'])}})}
var root=document.documentElement;
for(var c in T.c)root.style.setProperty('--'+c,T.c[c]);
root.setAttribute('data-festival',name);

/* ===== 图案：都从 (0,0) 往下挂 ===== */
function poly(n,R,r,cy,col){var p=[];for(var i=0;i<n*2;i++){var a=Math.PI*i/n-Math.PI/2,q=i%2?r:R;p.push((q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1))}return '<polygon points="'+p.join(' ')+'" fill="'+col+'" stroke="'+col+'" stroke-width="1.5" stroke-linejoin="round"/>'}
function ring(n,f){var s='';for(var i=0;i<n;i++)s+=f(360/n*i);return s}
function flame(y){return '<path d="M0 '+(y-15)+'c7 8 6 15 0 15s-7-7 0-15z" fill="#FFD36B"/><path d="M0 '+(y-8)+'c3 4 3 8 0 8s-3-4 0-8z" fill="#FFF6DA"/>'}
var ART={
  ball:function(c){return '<rect x="-4" width="8" height="6" rx="1.5" fill="#B8913C"/><circle cy="21" r="16" fill="'+c+'"/><path d="M-10 17a11 11 0 0 1 7-7" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" fill="none" stroke-linecap="round"/>'},
  star:function(c){return poly(5,16,7,16,c)},
  star8:function(c){return '<g fill="none" stroke="'+c+'" stroke-width="2.5"><rect x="-11" y="5" width="22" height="22"/><rect x="-11" y="5" width="22" height="22" transform="rotate(45 0 16)"/></g><circle cy="16" r="4" fill="'+c+'"/>'},
  star14:function(c){return poly(14,17,9,17,c)},
  bell:function(c){return '<path d="M0 2c9 0 11 8 11 15 0 5 2 7 5 10h-32c3-3 5-5 5-10C-11 10-9 2 0 2z" fill="'+c+'"/><circle cy="30" r="4" fill="#B8913C"/>'},
  snowflake:function(c){return '<g stroke="'+c+'" stroke-width="2.2" stroke-linecap="round" fill="none">'+ring(6,function(a){return '<path d="M0 17V1M-4 4l4 4 4-4" transform="rotate('+a+' 0 17)"/>'})+'</g>'},
  burst:function(c){return '<g stroke="'+c+'" stroke-width="2.2" stroke-linecap="round">'+ring(12,function(a){return '<path d="M0 '+(a%60?6:1)+'V12" transform="rotate('+a+' 0 19)"/>'})+'</g><circle cy="19" r="2" fill="'+c+'"/>'},
  lantern:function(c){return '<rect x="-9" width="18" height="5" rx="1.5" fill="#F0C255"/><ellipse cy="19" rx="20" ry="15" fill="'+c+'"/><g fill="none" stroke="#F0C255" stroke-width="1.6"><ellipse cy="19" rx="11" ry="15"/><path d="M0 4v30"/></g><rect x="-9" y="33" width="18" height="5" rx="1.5" fill="#F0C255"/><path d="M-4 38v11M0 38v15M4 38v11" stroke="#F0C255" stroke-width="1.8" stroke-linecap="round"/>'},
  paper:function(c){return '<path d="M-12 3h24l4 11-4 21h-24l-4-21z" fill="'+c+'"/><path d="M-12 3l5 11-4 21M12 3L7 14l4 21M-16 14h32" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>'},
  fu:function(){return '<rect x="-15" y="4" width="30" height="30" rx="2" transform="rotate(45 0 19)" fill="#F0C255"/><text y="27" text-anchor="middle" font-size="23" font-weight="700" fill="#8E171B">福</text>'},
  blossom:function(c){return ring(5,function(a){return '<circle cy="8" r="7.5" fill="'+c+'" transform="rotate('+a+' 0 17)"/>'})+'<circle cy="17" r="4" fill="#F0C255"/>'},
  heart:function(c){return '<path d="M0 31C-20 17-17 3-8 3c4 0 7 3 8 6 1-3 4-6 8-6 9 0 12 14-8 28z" fill="'+c+'"/>'},
  ketupat:function(){var s='';for(var i=0;i<4;i++)for(var j=0;j<4;j++)s+='<rect x="'+(-16+i*8)+'" y="'+(6+j*8)+'" width="8" height="8" fill="'+((i+j)%2?'#A9CF62':'#6FA544')+'"/>';return '<path d="M-3 43c-4 5-3 9-8 14M3 43c4 5 3 9 8 14" stroke="#A9CF62" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="rotate(45 0 22)">'+s+'</g>'},
  crescent:function(c){return '<path d="M7 3a17 17 0 1 0 9 25A14 14 0 1 1 7 3z" fill="'+c+'"/><g transform="translate(9 9) scale(.38)">'+poly(5,16,7,16,c)+'</g>'},
  fanous:function(c){return '<path d="M0 0l9 9h-18z" fill="'+c+'"/><path d="M-11 11h22l-4 25h-14z" fill="#FFE9AE" stroke="'+c+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M-4 11l1 25M4 11l-1 25" stroke="'+c+'" stroke-width="1.8"/><rect x="-10" y="36" width="20" height="5" rx="1.5" fill="'+c+'"/>'},
  diya:function(){return flame(18)+'<path d="M-20 19h40c-1 10-9 15-20 15s-19-5-20-15z" fill="#D9632B"/><path d="M-20 19h40" stroke="#F6C33B" stroke-width="3.5" stroke-linecap="round"/><g fill="#F6C33B"><circle cx="-9" cy="26" r="1.8"/><circle cy="28" r="1.8"/><circle cx="9" cy="26" r="1.8"/></g>'},
  marigold:function(c){return ring(10,function(a){return '<circle cy="5" r="5" fill="'+c+'" transform="rotate('+a+' 0 17)"/>'})+'<circle cy="17" r="10" fill="'+c+'"/><g fill="#fff" fill-opacity=".28">'+ring(7,function(a){return '<circle cy="10" r="3.2" transform="rotate('+a+' 0 17)"/>'})+'</g>'},
  lotus:function(c){return '<g fill="'+c+'"><path d="M0 31C-16 31-23 22-24 13c10 1 18 7 24 18z" fill-opacity=".7"/><path d="M0 31c16 0 23-9 24-18-10 1-18 7-24 18z" fill-opacity=".7"/><path d="M0 31C-14 24-15 12-11 6-3 11 0 20 0 31zM0 31c14-7 15-19 11-25C3 11 0 20 0 31z" fill-opacity=".85"/><path d="M0 31c-9-9-8-22 0-29 8 7 9 20 0 29z"/></g>'},
  feather:function(){return '<path d="M0 22v32" stroke="#8CC7A0" stroke-width="2" stroke-linecap="round"/><path d="M0 0c17 12 17 32 0 42C-17 32-17 12 0 0z" fill="#3F9C6E"/><ellipse cy="23" rx="9" ry="12" fill="#F0B540"/><ellipse cy="25" rx="6.5" ry="8" fill="#1F86B5"/><ellipse cy="27" rx="3.6" ry="4.6" fill="#17275C"/>'},
  padi:function(c){var s='';for(var i=0;i<6;i++)s+='<ellipse cx="'+(i%2?6:-6)+'" cy="'+(14+i*6)+'" rx="3" ry="6.5" transform="rotate('+(i%2?-32:32)+' '+(i%2?6:-6)+' '+(14+i*6)+')" fill="'+c+'"/>';return '<path d="M0 0v48" stroke="'+c+'" stroke-width="2" stroke-linecap="round"/>'+s+'<ellipse cy="51" rx="3" ry="6" fill="'+c+'"/>'},
  leaf:function(c){return '<path d="M0 0c11 16 11 34 0 50C-11 34-11 16 0 0z" fill="'+c+'"/><path d="M0 6v38" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/>'},
  zongzi:function(){return '<path d="M0 3c4 0 6 3 8 7l13 21c2 5 0 8-5 8h-32c-5 0-7-3-5-8L-8 10C-6 6-4 3 0 3z" fill="#4E8F55"/><path d="M0 3L-7 39M0 3l9 36" stroke="#2F6B40" stroke-width="1.6"/><path d="M-15 24c9 5 21 5 30 0M-19 33c12 4 26 4 38 0" stroke="#F2DFA8" stroke-width="2.4" fill="none"/>'},
  hibiscus:function(){return ring(5,function(a){return '<path d="M0 19C-13 13-10 0 0-1 10 0 13 13 0 19z" fill="#D8262C" stroke="#A81A20" stroke-width=".8" transform="rotate('+a+' 0 19)"/>'})+'<path d="M0 19c5 2 9 6 13 12" stroke="#FFD42A" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#FFD42A"><circle cx="14" cy="33" r="2.4"/><circle cx="17" cy="29" r="2"/><circle cx="10" cy="32" r="2"/></g>'},
  moon:function(){return '<circle cy="21" r="21" fill="#F9E3A6"/><g fill="#EBCB7C" fill-opacity=".7"><circle cx="-7" cy="14" r="4.5"/><circle cx="8" cy="24" r="6"/><circle cx="-6" cy="30" r="3"/></g>'},
  bowl:function(){return '<g stroke="#E8CBC3"><circle cx="-10" cy="14" r="8" fill="#fff"/><circle cx="10" cy="14" r="8" fill="#fff"/><circle cy="11" r="8.5" fill="#F0A9A0"/></g><path d="M-23 17h46c-1 12-10 19-23 19s-22-7-23-19z" fill="#A83B2E"/><path d="M-17 23h34" stroke="#F7E9E4" stroke-width="2" stroke-dasharray="4 4"/>'}
};

/* ===== 首页底部的景：只有华人节日有 ===== */
function p(d,f,o){return '<path d="'+d+'" fill="'+f+'"'+(o?' fill-opacity="'+o+'"':'')+'/>'}
function hill(W,y,h,n,ph,f,o){var d='M0 150V'+y;for(var i=0;i<=40;i++)d+='L'+(W*i/40).toFixed(1)+' '+(y-h*(.5+.5*Math.sin(i/40*6.283*n+ph))).toFixed(1);return p(d+'V150z',f,o)}
/* 一格一格的海浪纹 */
function waves(W,y,c,r,o){var s='';for(var j=0;y+j*r*.5<150+r;j++)for(var i=-1;i*r*2<W+r*2;i++){var x=i*r*2+(j%2?r:0),q=y+j*r*.5;[1,.68,.36].forEach(function(k){s+='<circle cx="'+x+'" cy="'+(q+r)+'" r="'+(r*k)+'" fill="'+T.c.bg+'" stroke="'+c+'" stroke-opacity="'+o+'" stroke-width="1.4"/>'})}return s}
var SCENE={
  clouds:function(W){
    function cloud(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="none" stroke="#F0C255" stroke-width="2.4" stroke-linecap="round"><path d="M-46 22h92M-30 22c-16 0-16-20-2-20 0-18 26-20 30-6 12-8 28 2 22 14 16-2 18 12 6 12"/><path d="M-4 12c-8 0-8-12 1-12s10 14-1 18"/></g>'}
    return cloud(W*.2,48,1)+cloud(W*.78,24,.8)+waves(W,84,'#F0C255',26,.75);
  },
  town:function(W){
    var s='',warm=name==='dongzhi',wall=warm?'#D9A79C':'#6E2231',roof=warm?'#A8584C':'#2B0710',lit=warm?'#FFE7A8':'#FFC95E',n=Math.ceil(W/92),w=W/n;
    for(var i=0;i<n;i++){var x=i*w,h=[46,64,38,56][i%4],y=150-h;
      s+='<rect x="'+(x+10)+'" y="'+y+'" width="'+(w-20)+'" height="'+h+'" fill="'+wall+'"/>'+p('M'+(x-2)+' '+(y+3)+'q'+(w*.2)+' -4 '+(w*.28)+' -20h'+(w*.48)+'q'+(w*.08)+' 16 '+(w*.28)+' 20z',roof);
      if(warm)s+=p('M'+(x+w*.24)+' '+(y-16)+'q'+(w*.26)+' -12 '+(w*.52)+' 0q-6 8 -14 2q-10 9 -18 1q-10 8 -16 -3z','#FFFFFF');
      s+='<g class="lamp" style="animation-delay:-'+i*.8+'s" fill="'+lit+'"><rect x="'+(x+w*.3)+'" y="'+(y+14)+'" width="10" height="13" rx="1"/><rect x="'+(x+w*.58)+'" y="'+(y+14)+'" width="10" height="13" rx="1"/></g>'}
    if(!warm)[[.14,40,.8],[.4,16,.6],[.63,46,.7],[.86,20,.9]].forEach(function(a){s+='<g transform="translate('+W*a[0]+' '+a[1]+') scale('+a[2]+')"><path d="M-11 0q11-7 22 0l-4 26h-14z" fill="#F59A4A"/><ellipse cy="26" rx="7" ry="2.5" fill="#FFE7A8"/></g>'});
    return s;
  },
  boat:function(W){
    var x=W/2,s=hill(W,70,34,1.5,1,'#86B895',.4)+hill(W,88,26,2,3.4,'#4E9466',.35);
    s+='<g transform="translate('+x+' 88)"><g stroke="#8A5A2B" stroke-width="2.6" stroke-linecap="round"><path d="M-52 6l-14 26M-26 6l-14 26M0 6l-14 26M26 6L12 32"/></g><g fill="#1C3828"><circle cx="-48" cy="-9" r="5.5"/><circle cx="-22" cy="-9" r="5.5"/><circle cx="4" cy="-9" r="5.5"/><circle cx="30" cy="-9" r="5.5"/></g><g fill="#C8402F"><path d="M-55 8q7-18 14 0zM-29 8q7-18 14 0zM-3 8q7-18 14 0zM23 8q7-18 14 0z"/></g>'+
      '<path d="M-88 -14c4 14 10 18 24 18H56c12 0 16-8 18-22l12 2c0 24-12 38-34 38H-54c-24 0-34-14-34-36z" fill="#2A6643"/><path d="M-62 14H54" stroke="#E3B649" stroke-width="3" stroke-dasharray="7 6"/>'+
      '<path d="M70 -14c-2-16 8-24 22-22l16 6c4 2 3 7-1 7l-10 1 8 5c-6 6-16 4-21 2-2 4-2 6-2 9z" fill="#E3B649"/><path d="M84 -36l-7-11M91 -36l-2-12" stroke="#E3B649" stroke-width="3.4" stroke-linecap="round"/><circle cx="92" cy="-28" r="2.4" fill="#1C3828"/><path d="M-88 -14c-8-6-8-16-2-22 0 8 6 10 10 12z" fill="#E3B649"/></g>';
    return s+waves(W,112,'#2A6643',22,.7);
  },
  bridge:function(W){
    var s=hill(W,128,30,1,1.6,'#4C4379',.9),n=9,a=W*.16,b=W*.84,i;
    for(i=0;i<26;i++)s+='<circle cx="'+(W*((i*37%100)/100)).toFixed(1)+'" cy="'+(6+(i*53%60))+'" r="'+(i%4?1.1:2)+'" fill="#F5EFFA" fill-opacity=".8"/>';
    for(i=0;i<n;i++){var k=i/(n-1),x=a+(b-a)*k,y=96-4*44*k*(1-k),m=k>.5?-1:1;
      s+='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+m+' 1)"><path d="M-20 5c8-2 11-9 20-9 6 0 9 3 13 4-4 2-6 8-14 8-7 0-12-2-19-3z" fill="#120E26"/><path d="M-6 0c-2-9-8-13-14-14 1 8 5 13 10 16z" fill="#F5EFFA"/></g>'}
    return s+'<path d="M'+W/2+' 46c-15-11-13-21-6-21 3 0 5 2 6 4 1-2 3-4 6-4 7 0 9 10-6 21z" fill="#F0A9BC"/>';
  },
  moon:function(W){
    var x=W*.68;
    return '<circle cx="'+x+'" cy="62" r="54" fill="#F9E3A6"/><g fill="#EBCB7C" fill-opacity=".55"><circle cx="'+(x-20)+'" cy="36" r="9"/><circle cx="'+(x+22)+'" cy="48" r="13"/><circle cx="'+(x+4)+'" cy="22" r="5"/></g>'+
    hill(W,122,34,1.4,.4,'#3B4478')+
    '<g transform="translate('+(x-14)+' 96)" fill="#FCF6E6"><ellipse cx="0" cy="8" rx="15" ry="12"/><circle cx="14" cy="-4" r="8.5"/><ellipse cx="10" cy="-19" rx="3" ry="10" transform="rotate(-14 10 -19)"/><ellipse cx="17" cy="-19" rx="3" ry="10" transform="rotate(10 17 -19)"/><circle cx="-15" cy="6" r="4.5"/><circle cx="17" cy="-5" r="1.4" fill="#22264A"/></g>'+
    hill(W,140,24,2,2.6,'#121735');
  }
};

/* ===== 顶部挂饰：首页大一点，里面的页面小一点 ===== */
var deco,wish,scene,LEN=[22,58,34,74,26,48,66,18];
function isHome(){return location.hash.length<2}
function hang(){
  var home=isHome(),W=root.clientWidth,s=home?1:.62,H=home?136:74,gap=home?70:52,n=Math.max(4,Math.round(W/gap)),step=W/n,out='',i;
  var col=T.c.soft;
  if(T.garland==='pine'){
    var m=Math.max(2,Math.round(W/150)),w=W/m,dip=home?26:14;
    for(i=0;i<m;i++){
      var needles='';
      for(var q=0;q<=22;q++){var u=q/22,x=(i+u)*w,y=4+4*dip*u*(1-u),l=home?9:6;needles+='M'+x.toFixed(1)+' '+y.toFixed(1)+'l'+(-l*.6)+' '+l+'M'+x.toFixed(1)+' '+y.toFixed(1)+'l'+(l*.6)+' '+l+'M'+x.toFixed(1)+' '+y.toFixed(1)+'l'+(l*.7)+' '+(-l*.5)}
      out+='<path d="'+needles+'" stroke="#3F8A63" stroke-width="'+(home?3.2:2.4)+'" stroke-linecap="round" fill="none"/>';
      for(q=1;q<6;q++){u=q/6;out+='<circle class="lamp" style="animation-delay:-'+(q*.7+i*.4).toFixed(1)+'s" cx="'+((i+u)*w).toFixed(1)+'" cy="'+(8+4*dip*u*(1-u)).toFixed(1)+'" r="'+(home?3.4:2.4)+'" fill="'+['#FFD778','#F2786A','#FFF3D0'][q%3]+'"/>'}
    }
  }else if(T.garland==='bunting'){
    var b=home?26:18,cs=['#D8262C','#FFFFFF','#FFD42A','#5B7BE0'];
    out+='<path d="M0 3H'+W+'" stroke="#fff" stroke-width="2"/>';
    for(i=0;i*b<W;i++)out+='<path d="M'+(i*b+2)+' 3h'+(b-4)+'l'+(-(b-4)/2)+' '+(b*.95)+'z" fill="'+cs[i%4]+'"/>';
  }
  for(i=0;i<n;i++){
    var it=T.items[i%T.items.length],len=(LEN[i%8]+(T.garland?14:0))*(home?1:.3);
    out+='<g transform="translate('+((i+.5)*step).toFixed(1)+' 0)"><g class="sway" style="animation-delay:-'+(i*1.3%6).toFixed(1)+'s"><path d="M0 0V'+len+'" stroke="'+col+'" stroke-width="1.2"/><g transform="translate(0 '+len+') scale('+s+')">'+ART[it[0]](it[1])+'</g></g></g>';
  }
  deco.style.height=H+'px';
  deco.innerHTML='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+out+'</svg>';
  if(scene){scene.style.display=home?'':'none';if(home)scene.innerHTML='<svg width="'+W+'" height="150" viewBox="0 0 '+W+' 150">'+SCENE[T.scene](W)+'</svg>'}
  wish.textContent=home?T.wish:'';
  wish.style.display=home?'':'none';
}

/* ===== 飘落：雪、花瓣、彩纸往下，灯火往上。数量少，不挡字 ===== */
function fall(){
  if(!T.fall||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches))return;
  var cv=document.createElement('canvas'),x=cv.getContext('2d'),kind=T.fall[0],cols=T.fall.slice(1),P=[],W,H,last=0;
  cv.id='fall';cv.setAttribute('aria-hidden','true');document.body.insertBefore(cv,document.body.firstChild);
  function size(){var d=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
  size();window.addEventListener('resize',size);
  var n=Math.min(kind==='snow'?60:28,Math.round(W*H/(kind==='snow'?8500:15000)));
  for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:kind==='snow'?1+Math.random()*2.2:kind==='glow'?1.2+Math.random()*1.8:3+Math.random()*3,v:kind==='glow'?-(5+Math.random()*9):14+Math.random()*22,a:Math.random()*6.3,w:.4+Math.random()*.8,c:cols[i%cols.length]});
  function tick(t){
    requestAnimationFrame(tick);
    if(t-last<30)return;
    var dt=Math.min((t-last)/1000,.1);last=t;x.clearRect(0,0,W,H);
    P.forEach(function(p){
      p.y+=p.v*dt;p.a+=p.w*dt;p.x+=Math.sin(p.a)*9*dt;
      if(p.y>H+10){p.y=-10;p.x=Math.random()*W}if(p.y<-12){p.y=H+8;p.x=Math.random()*W}
      x.fillStyle=p.c;x.globalAlpha=kind==='glow'?.25+.45*Math.abs(Math.sin(p.a*2)):.6;x.beginPath();
      if(kind==='petal'||kind==='confetti'){x.save();x.translate(p.x,p.y);x.rotate(p.a*1.6);kind==='petal'?x.ellipse(0,0,p.r,p.r*.55,0,0,6.3):x.rect(-p.r*.5,-p.r*.8,p.r,p.r*1.6);x.fill();x.restore()}
      else{x.arc(p.x,p.y,p.r,0,6.3);x.fill()}
    });
  }
  requestAnimationFrame(tick);
}
function start(){
  var app=document.getElementById('app');
  deco=document.createElement('div');deco.id='deco';deco.setAttribute('aria-hidden','true');
  wish=document.createElement('p');wish.id='wish';
  document.body.insertBefore(deco,app);document.body.insertBefore(wish,app);
  if(T.scene){scene=document.createElement('div');scene.id='scene';scene.setAttribute('aria-hidden','true');document.body.appendChild(scene)}
  hang();fall();
  window.addEventListener('hashchange',hang);
  var w=root.clientWidth;window.addEventListener('resize',function(){if(root.clientWidth!==w){w=root.clientWidth;hang()}});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
