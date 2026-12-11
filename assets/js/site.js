/* FortuneBox site script: shared by every page; each feature runs only if its elements exist */

var $=function(i){return document.getElementById(i)};
// headline word reveal
var h=$('h1');if(h)h.innerHTML=h.textContent.split(' ').map(function(w,i){return '<span class="w" style="--i:'+i+'">'+w+'</span>'}).join(' ');
// menu
$('mn').onclick=function(){var o=$('nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
$('nav').onclick=function(){this.classList.remove('open')};
// scroll: progress bar, header, timeline
var tl=$('tl');
function sc(){var d=document.documentElement,y=window.scrollY;$('bar').style.width=(y/(d.scrollHeight-innerHeight)*100)+'%';$('hd').classList.toggle('sc',y>30);
if(tl){var b=tl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.65-b.top)/b.height));tl.style.setProperty('--h',(p*100)+'%')}}
addEventListener('scroll',sc,{passive:true});sc();
// reveal + counters + timeline steps
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);el.classList.add('in');
if(el.dataset.n&&!el.classList.contains('st')){var t=+el.dataset.n,s=null;(function f(ts){s=s||ts;var p=Math.min((ts-s)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(0)}})},{threshold:.35});
document.querySelectorAll('.r,[data-n],.st').forEach(function(e){io.observe(e)});
// card spotlight
document.querySelectorAll('.card').forEach(function(c){c.onmousemove=function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}});
// SIP calculator
function fm(v){return v>=1e7?'₹'+(v/1e7).toFixed(2)+' Cr':v>=1e5?'₹'+(v/1e5).toFixed(2)+' L':'₹'+Math.round(v).toLocaleString('en-IN')}
var cur={iv:0,rt:0,tv:0};
function tw(id,to){var el=$(id),from=cur[id],s=null;(function f(ts){s=s||ts;var p=Math.min((ts-s)/450,1),v=from+(to-from)*p;el.textContent=fm(v);cur[id]=v;if(p<1)requestAnimationFrame(f)})(0)}
function calc(){var A=+$('a').value,Y=+$('y').value,R=+$('r').value,m=R/1200,n=Y*12;
['a','y','r'].forEach(function(k){var e=$(k);e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%')});
$('ao').textContent=fm(A);$('yo').textContent=Y+(Y>1?' years':' year');$('ro').textContent=R+'%';
function fv(k){var mm=k*12;return A*((Math.pow(1+m,mm)-1)/m)*(1+m)}
var T=fv(Y),I=A*n;tw('iv',I);tw('rt',T-I);tw('tv',T);
var P1='',P2='';for(var i=0;i<=Y;i++){var x=10+i/Y*580,v=fv(i),y1=205-(A*i*12)/T*185,y2=205-v/T*185;P1+=(i?'L':'M')+x+' '+y1;P2+=(i?'L':'M')+x+' '+y2}
$('cs').innerHTML='<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd60a" stop-opacity=".4"/><stop offset="1" stop-color="#ffd60a" stop-opacity="0"/></linearGradient></defs><path d="'+P2+'L590 205L10 205Z" fill="url(#cg)"/><path d="'+P1+'" fill="none" stroke="#9aa3b0" stroke-width="2" stroke-dasharray="5 5"/><path d="'+P2+'" fill="none" stroke="#ffd60a" stroke-width="3.5" stroke-linejoin="round"/>'}
if($('a')){['a','y','r'].forEach(function(k){$(k).oninput=calc});calc();}

var YD={2026:[85.8,40,122.5,104.2,214.2,260],2025:[210,170,130,150,90,60],2024:[240,200,230,120,80,110],2023:[250,230,190,160,120,70],2022:[140,180,120,200,170,230]};
function tch(y){var yy=YD[y],xs=[30,122,214,306,398,490],d='M'+xs[0]+','+yy[0],c='';
for(var i=1;i<6;i++){var m=(xs[i-1]+xs[i])/2;d+=' C'+m+','+yy[i-1]+' '+m+','+yy[i]+' '+xs[i]+','+yy[i]}
yy.forEach(function(v,i){c+='<circle cx="'+xs[i]+'" cy="'+v+'" r="'+(i==5?6:4)+'" fill="'+(i==5?'#ffd60a':'#080b10')+'" stroke="#ffd60a" stroke-width="2"/>'});
$('cb').innerHTML='<svg viewBox="0 0 520 300" role="img" aria-label="Illustrative price trend for '+y+'"><defs><linearGradient id="ha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd60a" stop-opacity=".18"/><stop offset="1" stop-color="#ffd60a" stop-opacity="0"/></linearGradient></defs><path d="'+d+'L490,300L30,300Z" fill="url(#ha)"/><path class="tpa" pathLength="1" d="'+d+'" fill="none" stroke="#ffd60a" stroke-width="3"/>'+c+'</svg>';
$('hp').innerHTML=y==2026?'₹270.63<span style="font:500 .75rem DM Mono,monospace;color:#ff6b6b;display:block">2026 -6.7%</span>':'Illustrative';
document.querySelectorAll('.yr button').forEach(function(b){b.classList.toggle('on',b.textContent==y)})}

if($('cb'))tch(2026);

addEventListener('DOMContentLoaded',function(){
// finance effects
var sy0=['₹','%','▲','$','₹','◆'];document.querySelectorAll('section,footer').forEach(function(hr){var n=hr.id=='home'?16:8;
for(var i=0;i<n;i++){var z=document.createElement('span');z.className='pz';z.setAttribute('aria-hidden','true');z.textContent=sy0[i%6];z.style.cssText='left:'+Math.random()*96+'%;font-size:'+(14+Math.random()*26)+'px;animation-duration:'+(14+Math.random()*14)+'s;animation-delay:-'+Math.random()*20+'s';hr.appendChild(z)}});
if($('lv')){
// portfolio vs Nifty 50 line chart (simulated)
var N=60,PW=340,nf=103,sp=4.2,S=[],F=[];
function rn(){return Math.random()-.5}
function stp(){nf+=rn()*.5+(106-nf)*.012+.01;sp+=(4.8-sp)*.08+rn()*.3;sp=Math.max(4,Math.min(6,sp))}
for(var i=0;i<N;i++){stp();S.push(nf);F.push(nf+sp)}
function ln(a,y,x){return a.map(function(v,i){return (i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)}).join('')}
function drawC(){var all=S.concat(F),mn=Math.min.apply(0,all),mx=Math.max.apply(0,all),pd=(mx-mn)*.15;mn-=pd;mx+=pd;
var y=function(v){return 12+(mx-v)/(mx-mn)*156},x=function(i){return i*PW/(N-1)},o='';
for(var g=0;g<4;g++)o+='<path d="M0 '+(12+g*52)+'H340" stroke="rgba(255,255,255,.07)"/>';
var pf=ln(F,y,x);
o+='<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd60a" stop-opacity=".3"/><stop offset="1" stop-color="#ffd60a" stop-opacity="0"/></linearGradient></defs>';
o+='<path d="'+pf+'L340 180L0 180Z" fill="url(#fg)" stroke="none"/>';
o+='<path d="'+ln(S,y,x)+'" fill="none" stroke="#9aa3b0" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/>';
o+='<path d="'+pf+'" fill="none" stroke="#ffd60a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
var fN=S[N-1],fF=F[N-1];
o+='<circle cx="340" cy="'+y(fF)+'" r="4.5" fill="#ffd60a"/><circle cx="340" cy="'+y(fN)+'" r="4" fill="#9aa3b0"/>';
function pill(v,c,t){return '<rect x="348" y="'+(y(v)-9)+'" width="50" height="18" rx="9" fill="'+c+'"/><text x="373" y="'+(y(v)+4)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#10120a">'+t+'</text>'}
o+=pill(fF,'#ffd60a','+'+(fF-100).toFixed(1)+'%')+pill(fN,'#9aa3b0','+'+(fN-100).toFixed(1)+'%');
$('lv').innerHTML=o;
$('pv').textContent='+'+sp.toFixed(1)+'%';
$('chg').innerHTML='ahead of <span class="cn">Nifty 50</span> &nbsp;·&nbsp; <span class="cf">Portfolio <b>+'+(fF-100).toFixed(1)+'%</b></span> vs <span class="cn">Nifty 50 <b>+'+(fN-100).toFixed(1)+'%</b></span>'}
setInterval(function(){stp();S.push(nf);F.push(nf+sp);S.shift();F.shift();drawC()},1800);drawC();
}
// services ticker
var SV=['Portfolio management services (PMS)','SIF','AIF','Mutual funds','Health insurance','Term insurance','Loan handling','Corporate bonds','Government bonds','Commercial real estate','Residential real estate','NRI investment planning','GIFT City investments','Investment and tax planning','Retirement planning'];
var sh=SV.map(function(t){return '<span class="tk"><span class="sd">◆</span>'+t+'</span>'}).join('');
if($('tp'))$('tp').innerHTML=sh+sh;
});
