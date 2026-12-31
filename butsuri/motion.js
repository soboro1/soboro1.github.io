// 単元3：運動方程式と摩擦力
{const $=i=>document.getElementById(i),f1=n=>String(+(n+1e-9).toFixed(2));
const arrow=(x,y,dx,dy,name,lx,ly,anc='start',c='var(--red)')=>{const L=Math.hypot(dx,dy);if(L<1)return'';const u=dx/L,v=dy/L,h=Math.min(18,L),bx=x+dx-u*h,by=y+dy-v*h;
return`<path d="M${x} ${y}L${bx} ${by}" stroke="${c}" stroke-width="7"/><path d="M${x+dx} ${y+dy}L${bx-v*11} ${by+u*11}L${bx+v*11} ${by-u*11}Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="6" fill="${c}"/><text x="${lx}" y="${ly}" text-anchor="${anc}" class="lb">${name}</text>`};
const floor='<path d="M0 270H600V360H0Z" fill="var(--near)"/><path d="M0 270H600" stroke="var(--ink)" stroke-width="4"/>';
const box=(x,y)=>`<rect x="${x-60}" y="${y-100}" width="120" height="100" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/><path d="M${x-60} ${y-74}h120" stroke="var(--ink)" stroke-width="2"/>`;
const pos=(x,y,dx,dy,t,lx,ly,anc)=>arrow(x,y,dx,dy,t,lx,ly,anc,'var(--ink)');
const NG='たて方向の力です。箱はよこにしか動かないので、よこ方向の式には入れません。';
// [名前, 式の記号, 正解, 間違えたときの説明]
const S=[
{n:'床で引く',q:'ざらざらした床の箱を、糸で右に引く。箱は右へ加速中',bg:floor+box(290,270)+'<path d="M350 225H470" stroke="var(--ink)" stroke-width="3"/>'+arrow(350,225,110,0,'引く力 T',410,205,'middle')+arrow(280,270,-90,0,'動摩擦力 f',182,310,'middle')+arrow(276,220,0,90,'重力',292,330)+arrow(312,270,0,-140,'垂直抗力',328,150)+pos(430,40,110,0,'正の向き',418,48,'end'),
 f:[['引く力','T','+','正の向き（右）と同じ向きの力なので ＋ です。'],['重力','mg','0',NG],['動摩擦力','f','-','箱は右へすべっているので、動摩擦力は左向き。正の向きと逆なので − です。'],['垂直抗力','N','0',NG]],
 end:'右向きの力から、左向きの力をひいた残りが、箱を加速させています。'},
{n:'真上に引く',q:'箱を糸で真上に引き上げる。箱は上へ加速中',bg:box(300,240)+'<path d="M300 140V10" stroke="var(--ink)" stroke-width="3"/>'+arrow(300,140,0,-120,'張力 T',318,60)+arrow(300,195,0,90,'重力 mg',318,300)+pos(80,130,0,-90,'正の向き',98,90),
 f:[['重力','mg','-','重力は下向き。正の向き（上）と逆なので − です。箱はたてに動くので、今度は重力が式に入ります。'],['張力','T','+','張力は上向き。正の向きと同じなので ＋ です。'],['上に進む力','F','0','そういう力はありません。箱が触れているのは糸だけ。上に進むのは、張力が重力より大きいからです。']],
 end:'上へ加速しているので、張力は重力より大きくなります。「張力 = 重力」になるのは、つり合っているときだけです。'},
{n:'坂をすべる',q:'なめらかな坂（摩擦なし）を、箱がすべり下りる',bg:'<path d="M80 64L540 329.6V360H80Z" fill="var(--near)"/><path d="M80 64L540 329.6" stroke="var(--ink)" stroke-width="4"/><g transform="translate(290 185) rotate(30)"><rect x="-55" y="-84" width="110" height="82" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/></g>'+arrow(311,149,0,130,'重力 mg',300,308,'end')+arrow(290,185,56,-97,'垂直抗力',360,96)+'<path d="M311 149L367.3 181.5L311 279M311 149L254.7 246.5L311 279" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="8 6"/><text x="378" y="186" class="lb">mg sinθ</text><text x="244" y="250" text-anchor="end" class="lb">mg cosθ</text>'+pos(450,60,86,50,'正の向き',440,50,'middle'),
 f:[['垂直抗力','N','0','坂に垂直な力です。坂にそった方向の式には入れません。'],['重力の、坂にそった成分','mg sinθ','+','坂を下る向きなので、正の向きと同じ。＋ です。'],['重力の、坂に垂直な成分','mg cosθ','0','坂に垂直な成分です。垂直抗力とつり合っていて、すべる向きには効きません。'],['すべる力','F','0','そういう力はありません。すべるのは、重力の坂にそった成分があるからです。']],
 end:'両辺を m でわると a = g sinθ。重い箱でも軽い箱でも、加速度は同じです。mg sinθ になる理由は、下の「重力を2つに分ける」で確かめられます。'},
{n:'手をはなした後',q:'押した箱から手をはなした。箱は右へすべりながら遅くなる',bg:floor+box(290,270)+'<path d="M150 190h56M130 220h76M150 250h56" stroke="var(--ink)" stroke-width="4"/>'+arrow(280,270,-90,0,'動摩擦力 f',182,310,'middle')+arrow(276,220,0,90,'重力',292,330)+arrow(312,270,0,-140,'垂直抗力',328,150)+pos(430,40,110,0,'正の向き',418,48,'end'),
 f:[['右に進む力','F','0','もう手は触れていません。右へ進んでいるのは勢い（慣性）があるからで、力があるからではありません。'],['動摩擦力','f','-','箱は右へすべっているので、動摩擦力は左向き。正の向きと逆なので − です。'],['重力','mg','0',NG],['垂直抗力','N','0',NG]],
 end:'加速度がマイナスになり、だんだん遅くなります。進む向きと加速度の向きは、同じとは限りません。'}];
let st={i:0,pick:{},msg:'',m:2,F:12};window.motionState=()=>st;
const pk=()=>st.pick[st.i]||(st.pick[st.i]={}),ok=i=>S[i].f.every((f,j)=>(st.pick[i]||{})[j]===f[2]);
const eq=()=>{const s=S[st.i],p=pk(),t=v=>s.f.filter((f,j)=>p[j]===v).map(f=>f[1]),a=t('+'),b=t('-');
const r=(a.join(' + ')+b.map((x,i)=>(a.length||i?' − ':'−')+x).join(''))||(s.f.every((f,j)=>p[j]==='0')?'0':'?');return 'ma = '+r.replace(/sin|cos/g,'<span>$&</span>')};
const draw=()=>{const s=S[st.i],p=pk();$('mscenes').innerHTML=S.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===st.i}">${x.n}${ok(i)?' ✓':''}</button>`).join('');
$('mstage').innerHTML=s.bg;$('mstage').setAttribute('aria-label',s.q);$('mq').textContent=s.q;
$('msigns').innerHTML=s.f.map((f,j)=>`<div class="sg" role="group" aria-label="${f[0]}"><b>${f[0]}</b>${[['+','＋'],['-','−'],['0','入れない']].map(v=>`<button data-j="${j}" data-v="${v[0]}" aria-pressed="${p[j]===v[0]}">${v[1]}</button>`).join('')}</div>`).join('');
$('meq').innerHTML=eq();$('mmsg').innerHTML=st.msg||'正の向きと同じなら ＋、逆なら −。動く向きに関係しない力は「入れない」を選びます。'};
$('mscenes').onclick=e=>{const i=e.target.dataset.i;if(i){st.i=+i;st.msg='';draw();document.querySelector(`#mscenes [data-i="${i}"]`).focus()}};
$('msigns').onclick=e=>{const{j,v}=e.target.dataset;if(!v)return;pk()[j]=v;st.msg='';draw();document.querySelector(`#msigns [data-j="${j}"][data-v="${v}"]`).focus()};
$('mdone').onclick=()=>{const s=S[st.i],p=pk(),none=s.f.findIndex((f,j)=>!p[j]),bad=s.f.findIndex((f,j)=>p[j]!==f[2]);
st.msg=none>=0?`「${s.f[none][0]}」を、まだ選んでいません。`:bad>=0?`<b>「${s.f[bad][0]}」を見直しましょう。</b>${s.f[bad][3]}`:`<b class="y">式ができました。</b>${s.end}`;draw()};
$('mclear').onclick=()=>{st.pick[st.i]={};st.msg='';draw()};
// 摩擦の実験：静止摩擦係数0.50、動摩擦係数0.25、g = 9.8
const G=9.8,MU=.5,MK=.25;let raf=0,x=0;
const lab=()=>{const N=st.m*G,mx=MU*N,k=MK*N,mv=st.F>mx,fr=mv?k:st.F,a=mv?(st.F-k)/st.m:0,s=5;
$('mm').value=st.m;$('mF').value=st.F;$('oM').textContent=st.m+'.0 kg';$('oF').textContent=st.F+' N';
const c=160+x;$('mbox').innerHTML='<path d="M0 150H600V200H0Z" fill="var(--near)"/><path d="M0 150H600" stroke="var(--ink)" stroke-width="4"/>'+`<rect x="${c-45}" y="${150-50-st.m*8}" width="90" height="${50+st.m*8}" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/>`+arrow(c+45,115,st.F*s,0,`引く力 ${st.F} N`,c+58,92)+arrow(c-10,150,-fr*s,0,`摩擦力 ${f1(fr)} N`,Math.max(8,c-130),188);
const X=v=>60+v*17,Y=v=>250-v*7.4;let g='';for(const v of[10,20,30])g+=`<path d="M60 ${Y(v)}H570M${X(v)} 250V28" stroke="var(--line)" stroke-width="2"/><text x="50" y="${Y(v)+7}" text-anchor="end">${v}</text><text x="${X(v)}" y="276" text-anchor="middle">${v}</text>`;
g+=`<path d="M60 28V250H570" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M60 250L${X(mx)} ${Y(mx)}" stroke="var(--ink)" stroke-width="5"/><path d="M${X(mx)} ${Y(mx)}V${Y(k)}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 5"/><path d="M${X(mx)} ${Y(k)}H570" stroke="var(--ink)" stroke-width="5"/><circle cx="${X(st.F)}" cy="${Y(fr)}" r="11" fill="var(--red)" stroke="var(--bg)" stroke-width="3"/><text x="${X(mx)}" y="${Y(mx)-14}" text-anchor="middle" class="lb">最大 ${f1(mx)} N</text><text x="60" y="18">摩擦力［N］</text><text x="570" y="302" text-anchor="end">引く力［N］</text>`;
$('mgraph').innerHTML=g;
$('mcalc').innerHTML=`垂直抗力 N = ${st.m}.0 × 9.8 = ${f1(N)} N<br>最大静止摩擦力 0.50 × ${f1(N)} = ${f1(mx)} N<br>動摩擦力 0.25 × ${f1(N)} = ${f1(k)} N`;
$('mres').innerHTML=mv?`${st.m}.0 × a = ${st.F} − ${f1(k)}`:'a = 0';
$('msay').innerHTML=mv?`<b>加速度 ${f1(a)} m/s²ですべります。</b>引く力が最大静止摩擦力 ${f1(mx)} Nを超えたので、動摩擦力 ${f1(k)} Nに変わりました。もっと強く引いても、動摩擦力は変わりません。`:st.F?`<b>動きません。</b>静止摩擦力は、引く力と同じ ${st.F} Nです。最大の ${f1(mx)} Nではありません。引く力に合わせて、必要な分だけはたらきます。`:'<b>摩擦力は0です。</b>引いていなければ、摩擦力もはたらきません。';
return a};
const halt=()=>{cancelAnimationFrame(raf);raf=0;x=0};
$('mm').oninput=e=>{halt();st.m=+e.target.value;lab()};$('mF').oninput=e=>{halt();st.F=+e.target.value;lab()};
$('mgo').onclick=()=>{halt();const a=lab();if(!a)return;const end=600-160-45-40;if(matchMedia('(prefers-reduced-motion:reduce)').matches){x=end;lab();return}
let t0=0;const step=n=>{t0=t0||n;const t=(n-t0)/1000;x=Math.min(end,50*a*t*t);lab();if(x<end)raf=requestAnimationFrame(step);else raf=setTimeout(()=>{halt();lab()},900)};raf=requestAnimationFrame(step)};
// 坂の分解：重さ20 N（1 N = 6.5）。坂は右下がり
let th=30;const slope=()=>{const r=th*Math.PI/180,c=Math.cos(r),s=Math.sin(r),K=6.5,P=[230,170],B=[P[0]+39*s,P[1]-39*c],A=[P[0]+270*c,P[1]+270*s],W=20*K,Y=x=>P[1]+(x-P[0])*Math.tan(r);
const al=[B[0]+W*s*c,B[1]+W*s*s],pe=[B[0]-W*c*s,B[1]+W*c*c],lb=(R,a,o)=>[o[0]-R*Math.sin(a),o[1]+R*Math.cos(a)];
const g1=lb(72,th<20?r+.35:r/2,B),e=th<20?-.2:r/2,g2=[A[0]-104*Math.cos(e),A[1]-104*Math.sin(e)+8];
$('sth').value=th;$('oS').textContent=th+'°';
$('sstage').innerHTML=`<path d="M0 ${Y(0)}L600 ${Y(600)}V900H0Z" fill="var(--near)"/><path d="M0 ${Y(0)}L600 ${Y(600)}" stroke="var(--ink)" stroke-width="4"/><g transform="translate(${P}) rotate(${th})"><rect x="-50" y="-78" width="100" height="76" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/></g>`
+(th?`<path d="M${A[0]-125} ${A[1]}H${A[0]}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="8 6"/><path d="M${A[0]-78} ${A[1]}A78 78 0 0 1 ${A[0]-78*c} ${A[1]-78*s}" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M${al}L${B[0]} ${B[1]+W}L${pe}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="8 6"/>`:'')
+arrow(...B,al[0]-B[0],al[1]-B[1],`坂にそって ${(20*s).toFixed(1)} N`,Math.max(al[0]+14,300),al[1]+2,'start','var(--ink)')
+(th?arrow(...B,pe[0]-B[0],pe[1]-B[1],`垂直に ${(20*c).toFixed(1)} N`,pe[0]-14,pe[1]+8,'end','var(--ink)'):'')
+arrow(...B,0,W,'重力 20 N',B[0]+(th<15?16:0),B[1]+W+(th<15?8:30),th<15?'start':'middle')
+(th?`<path d="M${lb(48,0,B)}A48 48 0 0 1 ${lb(48,r,B)}" fill="none" stroke="var(--ink)" stroke-width="4"/><text x="${g1[0]}" y="${g1[1]+8}" text-anchor="middle" class="lb">θ</text><text x="${g2[0]}" y="${g2[1]}" text-anchor="middle" class="lb">θ</text>`:'');
$('sstage').setAttribute('aria-label',`角度${th}度の坂。重力20 Nを、坂にそった成分${(20*s).toFixed(1)} Nと、坂に垂直な成分${(20*c).toFixed(1)} Nに分けた図`);
$('scalc').innerHTML=`坂にそった成分 20 × sin${th}° = ${(20*s).toFixed(1)} N<br>坂に垂直な成分 20 × cos${th}° = ${(20*c).toFixed(1)} N`;
$('ssay').textContent=th===0?'平らな床です。坂にそった成分は0なので、箱はすべりません。':th===30?'坂にそった成分は、ちょうど重力の半分です。':th===45?'2つの成分が同じ大きさになります。':'坂が急になるほど、坂にそった成分は大きく、坂に垂直な成分は小さくなります。'};
$('sth').oninput=e=>{th=+e.target.value;slope()};
// N の3つの例（重さ20 N、1 N = 4）
const nb=(x,y)=>`<rect x="${x-45}" y="${y-60}" width="90" height="60" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/>`,nf='<path d="M0 150H300V165H0Z" fill="var(--near)"/><path d="M0 150H300" stroke="var(--ink)" stroke-width="4"/>',q=Math.PI/6;
$('ncase').innerHTML=[['床に置いただけ','N = mg','上向きは N だけなので、重力と同じ20 Nです。',nf+nb(150,150)+arrow(138,120,0,80,'20 N',126,206,'end')+arrow(162,150,0,-80,'垂直抗力 20 N',162,58,'middle')],
['糸で斜め上に引く','N = mg − <span>上に引く分</span>','糸が上向きに5 N分だけ持ち上げると、N は 20 − 5 = 15 Nに減ります。摩擦力も小さくなります。',nf+nb(130,150)+arrow(118,120,0,80,'20 N',106,206,'end')+arrow(142,150,0,-60,'垂直抗力 15 N',130,72,'middle')+arrow(175,110,34.6,-20,'糸',222,104)],
['坂に置く','N = mg cosθ','重力のうち、坂に垂直な成分だけを支えます。30°なら 20 × 0.87 = 約17 Nです。',`<path d="M0 63.4L300 236.6V240H0Z" fill="var(--near)"/><path d="M0 63.4L300 236.6" stroke="var(--ink)" stroke-width="4"/><g transform="translate(150 150) rotate(30)">${nb(0,0)}</g>`+arrow(165,124,0,80,'20 N',153,226,'end')+arrow(150,150,69.3*.5,-69.3*Math.cos(q),'垂直抗力 約17 N',294,48,'end')]].map(c=>`<div><h3>${c[0]}</h3><svg viewBox="0 0 300 240" role="img" aria-label="${c[0]}ときの重力と垂直抗力">${c[3]}</svg><div class="eq" style="font-size:25px">${c[1]}</div><p>${c[2]}</p></div>`).join('');
window.motionStart=d=>{if(d&&d.pick)st={...st,...d};draw();slope();lab()};
makeQuiz($('mqs'),$('mscore'),$('mreset'),'butsuri-motion',[
['質量2.0 kgの物体に、合計6.0 Nの力がはたらいています。加速度は？',[['12 m/s²','かけ算をしています。ma = F なので、a = F ÷ m です。'],['3.0 m/s²',1],['0.33 m/s²','割る順番が逆です。力を質量で割ります。'],['6.0 m/s²','6.0は力の数字です。質量が大きいほど加速しにくくなるので、質量で割ります。']],'2.0 × a = 6.0 なので、a = 3.0。'],
['質量3.0 kgの箱を、水平に12 Nで引いています。動摩擦力は3.0 Nです。加速度は？',[['4.0 m/s²','摩擦力を忘れています。F は「引く力」ではなく「力の合計」です。'],['5.0 m/s²','摩擦力をたしています。動く向きと逆なので、ひきます。'],['9.0 m/s²','9.0は力の合計（N）です。最後に質量で割ります。'],['3.0 m/s²',1]],'3.0 × a = 12 − 3.0 = 9.0 なので、a = 3.0。'],
['質量2.0 kgの荷物を、糸で真上に加速度1.2 m/s²で引き上げます。糸の張力は？（重力加速度は9.8 m/s²）',[['22 N',1],['20 N','張力 = 重力 としています。それは、つり合っているときだけです。'],['2.4 N','重力を忘れています。ma は「力の合計」で、張力そのものではありません。'],['17 N','符号が逆です。上へ加速するには、張力が重力より大きくなければいけません。']],'上を正として 2.0 × 1.2 = T − 2.0 × 9.8。T = 2.4 + 19.6 = 22。'],
['床の箱を横から5.0 Nで押しましたが、動きません。最大静止摩擦力は8.0 Nです。いまの摩擦力は？',[['8.0 N','8.0 Nは「これ以上は耐えられない」という限界の値です。もし8.0 Nもあれば、箱は押した向きと逆に動いてしまいます。'],['3.0 N','ひき算はいりません。3.0 Nは、あとどれだけ耐えられるかの数字です。'],['5.0 N',1],['0 N','摩擦力がなければ、箱は動き出します。']],'止まっているので、つり合いを使います。押す力と同じ5.0 N。'],
['質量2.0 kgの箱が、水平な床をすべっています。動摩擦係数は0.25です。動摩擦力は？（重力加速度は9.8 m/s²）',[['0.50 N','質量に係数をかけています。かけるのは垂直抗力（N）です。'],['4.9 N',1],['20 N','これは垂直抗力の大きさです。動摩擦係数をかけます。'],['78 N','割り算をしています。動摩擦力 = 動摩擦係数 × 垂直抗力 です。']],'垂直抗力は 2.0 × 9.8 = 19.6 N。0.25 × 19.6 = 4.9。'],
['押した箱から手をはなすと、右へすべりながら遅くなりました。動摩擦力の大きさを f、右を正とすると、運動方程式は？',[['ma = f','動摩擦力は左向き。右が正なので、マイナスをつけます。'],['ma = 0','これだと速さが変わりません。遅くなっているので、力の合計は0ではありません。'],['ma =（進む力）− f','手をはなした後に、進む向きの力はありません。箱に触れているものを、もう一度たしかめましょう。'],['ma = −f',1]],'よこ方向の力は動摩擦力だけです。左向きなので ma = −f。']]);
}
