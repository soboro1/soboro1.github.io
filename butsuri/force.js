// 単元2：力の見つけ方とつり合い
{const $=i=>document.getElementById(i);
const arrow=(x,y,dx,dy,name,lx,ly,anc='start')=>{const L=Math.hypot(dx,dy);if(L<1)return'';const u=dx/L,v=dy/L,h=Math.min(18,L),bx=x+dx-u*h,by=y+dy-v*h;
return`<path d="M${x} ${y}L${bx} ${by}" stroke="var(--red)" stroke-width="7"/><path d="M${x+dx} ${y+dy}L${bx-v*11} ${by+u*11}L${bx+v*11} ${by-u*11}Z" fill="var(--red)"/><circle cx="${x}" cy="${y}" r="6" fill="var(--red)"/><text x="${lx}" y="${ly}" text-anchor="${anc}" class="lb">${name}</text>`};
const floor='<path d="M0 290H600V380H0Z" fill="var(--near)"/><path d="M0 290H600" stroke="var(--ink)" stroke-width="4"/>';
const bag='<path d="M272 200v-14q0-16 28-16t28 16v14" fill="none" stroke="var(--ink)" stroke-width="7"/><rect x="232" y="198" width="136" height="92" rx="14" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/><path d="M234 226H366" stroke="var(--ink)" stroke-width="3"/>';
const G=['重力',1],N=['床からの垂直抗力',1];
const S=[
{n:'床のかばん',o:'かばん',q:'電車の床に置いたかばん',bg:floor+bag,
 f:{g:arrow(286,244,0,110,'重力',302,352),n:arrow(314,290,0,-110,'垂直抗力',330,186)},
 c:[['g',...G],['a','かばんが床を押す力','これは床にはたらく力です。いま描くのは「かばんが受ける力」だけ。主語が「かばんが」になったら、かばんの図には描きません。'],['n',...N]],
 miss:{g:'地球上の物体には、必ず重力がはたらきます。最初に描いておきましょう。',n:'かばんは床に触れています。床から受ける力がまだです。'},
 end:'重力と垂直抗力が同じ大きさで逆向き。だから、かばんは動きません。'},
{n:'つるしたお守り',o:'お守り',q:'糸でつるして止まっているお守り',bg:'<path d="M0 0H600V30H0Z" fill="var(--near)"/><path d="M0 30H600" stroke="var(--ink)" stroke-width="4"/><path d="M300 30V160" stroke="var(--ink)" stroke-width="3"/><path d="M262 176l18-18h40l18 18v82h-76z" fill="var(--sun)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>',
 f:{g:arrow(300,212,0,100,'重力',318,308),t:arrow(300,158,0,-100,'糸の張力',318,82)},
 c:[['n','垂直抗力','垂直抗力は、面に触れているときに受ける力です。お守りは床にも壁にも触れていません。'],['g',...G],['t','糸の張力',1],['c','天井が引く力','お守りは天井に触れていません。触れているのは糸だけなので、力も糸から受けます。']],
 miss:{g:'糸で支えられていても、重力はなくなりません。',t:'お守りは糸に触れています。糸から受ける力がまだです。'},
 end:'糸の張力と重力がつり合っています。糸は、引く向きにしか力を出せません。'},
{n:'押しても動かない箱',o:'箱',q:'横から押しても動かない箱',bg:floor+'<rect x="235" y="180" width="130" height="110" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/><path d="M235 206H365" stroke="var(--ink)" stroke-width="2"/><path d="M60 216h112q0-14 16-14h30q10 0 10 9v34q0 10-10 10h-30q-12 0-16-11H60z" fill="light-dark(#fff,#c9d8e4)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>',
 f:{g:arrow(286,235,0,110,'重力',302,352),n:arrow(322,290,0,-140,'垂直抗力',338,158),p:arrow(235,228,76,0,'手が押す力',150,186,'middle'),f:arrow(300,290,-76,0,'静止摩擦力',214,328,'end')},
 c:[['p','手が押す力',1],['g',...G],['i','箱の動きたくない力','そういう力はありません。箱を止めているのは、床から受ける静止摩擦力です。力は「何から受けるか」を必ず言えます。'],['f','床からの静止摩擦力',1],['n',...N]],
 miss:{g:'横の力に気を取られがちですが、重力はいつもあります。',n:'箱は床に触れています。床が箱を支える力がまだです。',p:'箱は手に触れています。手から受ける力がまだです。',f:'押しているのに動かないのは、床から逆向きの力も受けているからです。床との接触面を、もう一度見てください。'},
 end:'たては重力と垂直抗力、よこは押す力と静止摩擦力。向きごとに分けて、つり合いを考えます。'},
{n:'坂のスーツケース',o:'スーツケース',q:'坂の上で止まっているスーツケース（車輪はロック）',bg:'<path d="M60 341L540 64V380H60Z" fill="var(--near)"/><path d="M60 341L540 64" stroke="var(--ink)" stroke-width="4"/><g transform="translate(300 202.5) rotate(-30)"><rect x="-60" y="-84" width="120" height="80" rx="10" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/><path d="M60 -64h32v44H60M-30 -84v80M30 -84v80" fill="none" stroke="var(--ink)" stroke-width="4"/></g>',
 f:{g:arrow(278,164,0,120,'重力',294,300),n:arrow(278,215,-52,-90,'垂直抗力',216,112,'end'),f:arrow(310,197,52,-30,'静止摩擦力',376,196)},
 c:[['s','すべり落ちようとする力','これは新しい力ではなく、重力を坂の方向に分けたもの（分力）です。重力と一緒に描くと、二重に数えてしまいます。'],['n','坂からの垂直抗力',1],['g',...G],['f','坂からの静止摩擦力',1]],
 miss:{g:'坂の上でも、重力は真下にはたらきます。',n:'坂の面に触れています。面に垂直な力がまだです。',f:'すべり落ちずに止まっているのは、坂にそって支える力があるからです。'},
 end:'垂直抗力は「真上」ではなく「面に垂直」。重力は坂でも「真下」。この2つの向きが大事です。'},
{n:'走る電車のかばん',o:'かばん',q:'一定の速さでまっすぐ走る電車の、床に置いたかばん',bg:'<path d="M40 40h200v100H40zM360 40h200v100H360z" fill="var(--far)" stroke="var(--ink)" stroke-width="4"/><path d="M60 75h90M100 105h120M380 75h110M430 105h110" stroke="var(--bg)" stroke-width="4"/><text x="300" y="30" text-anchor="middle" class="lb2">電車は右へ、一定の速さで走行中</text>'+floor+bag,
 f:{g:arrow(286,244,0,110,'重力',302,352),n:arrow(314,290,0,-110,'垂直抗力',330,186)},
 c:[['m','進む向きの力','一定の速さで進むのに、進む向きの力はいりません。いま、かばんを前に押しているものは何もありません。「動いている＝力がある」ではないのです。'],['g',...G],['n',...N],['b','後ろ向きの力','速さが変わっていないので、前にも後ろにも力はありません。後ろに引っぱられる感じがするのは、加速しているときです。']],
 miss:{g:'走っていても、重力は変わらずはたらきます。',n:'かばんは床に触れています。床から受ける力がまだです。'},
 end:'止まっているときと、まったく同じ図になります。一定の速さでまっすぐ動くときも、力はつり合っています（慣性の法則）。'}];
let st={i:0,got:{},msg:'',p:5};window.forceState=()=>st;
const got=()=>st.got[st.i]||(st.got[st.i]=[]),need=()=>Object.keys(S[st.i].f),full=i=>Object.keys(S[i].f).every(k=>(st.got[i]||[]).includes(k));
const draw=()=>{const s=S[st.i];$('fscenes').innerHTML=S.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===st.i}">${x.n}${full(i)?' ✓':''}</button>`).join('');
$('fq').textContent=s.q;$('stage').innerHTML=s.bg+got().map(k=>s.f[k]).join('');$('stage').setAttribute('aria-label',s.q+'。描いた力は'+(got().length?s.c.filter(c=>got().includes(c[0])).map(c=>c[1]).join('、'):'まだありません'));
$('fchips').innerHTML=s.c.map(c=>`<button data-k="${c[0]}" aria-pressed="${got().includes(c[0])}">${c[1]}</button>`).join('');$('fmsg').innerHTML=st.msg||`${s.o}が受ける力を、下から選んでください。全部とは限りません。`};
$('fscenes').onclick=e=>{const i=e.target.dataset.i;if(i){st.i=+i;st.msg='';draw();document.querySelector(`#fscenes [data-i="${i}"]`).focus()}};
$('fchips').onclick=e=>{const k=e.target.dataset.k;if(!k)return;const s=S[st.i],c=s.c.find(c=>c[0]===k),g=got();
if(c[2]!==1)st.msg=`<b>描きません。</b>${c[2]}`;else if(g.includes(k)){st.got[st.i]=g.filter(x=>x!==k);st.msg=`${c[1]}を消しました。`}else{g.push(k);st.msg=`${c[1]}を描きました。ほかに触れているものはありませんか？`}
draw();document.querySelector(`#fchips [data-k="${k}"]`).focus()};
$('fdone').onclick=()=>{const m=need().filter(k=>!got().includes(k));st.msg=m.length?`<b>あと${m.length}つあります。</b>${S[st.i].miss[m[0]]}`:`<b class="y">全部そろいました。</b>${S[st.i].end}`;draw()};
$('fclear').onclick=()=>{st.got[st.i]=[];st.msg='';draw()};
const bal=()=>{const p=st.p,n=20-p,k=6;$('pull').value=p;$('oP').textContent=p>0?`上に ${p} N`:p<0?`下に ${-p} N`:'0 N';
const string=p>0?'<path d="M300 170V20" stroke="var(--ink)" stroke-width="3"/>':'';
$('bstage').innerHTML=floor+string+bag+arrow(274,244,0,20*k,'重力 20 N',262,350,'end')+arrow(326,290,0,-n*k,`垂直抗力 ${n} N`,382,Math.min(270,300-n*k),'start')+(p>0?arrow(300,170,0,-p*k,`引く力 ${p} N`,284,Math.max(40,150-p*k/2),'end'):p<0?arrow(300,170+p*k,0,-p*k,`押す力 ${-p} N`,284,150,'end'):'');
$('beq').innerHTML=p>0?`${n} + ${p} = 20`:p<0?`${n} = 20 + ${-p}`:'20 = 20';
$('bsay').innerHTML=(p===20?'垂直抗力は0。かばんが床から離れる、ちょうどその瞬間です。':p>0?'糸が一部を支えるので、床が支える分は減ります。':p<0?'上から押された分まで、床が支えています。':'ほかに何もしなければ、垂直抗力は重力と同じ大きさです。')+' 垂直抗力は、つり合いの式から求めます。'};
$('pull').oninput=e=>{st.p=+e.target.value;bal()};
const book=(y,c='var(--bg)')=>`<path d="M70 ${y}h160v32H70z" fill="${c}" stroke="var(--ink)" stroke-width="4"/><path d="M70 ${y+10}h160" stroke="var(--ink)" stroke-width="2"/>`,desk=y=>`<path d="M20 ${y}h260v20H20zM40 ${y+20}h16v90H40zM244 ${y+20}h16v90h-16z" fill="var(--near)" stroke="var(--ink)" stroke-width="3"/>`;
$('ar1').innerHTML=desk(170)+book(138)+arrow(136,154,0,80,'重力',122,232,'end')+arrow(164,170,0,-80,'垂直抗力',180,108);
$('ar2').innerHTML=book(100)+desk(190)+arrow(150,132,0,-80,'机が本を押す力',150,38,'middle')+arrow(150,190,0,80,'本が机を押す力',150,296,'middle');
window.forceStart=d=>{if(d&&d.got)st={...st,...d};draw();bal()};
makeQuiz($('fqs'),$('fscore'),$('freset'),'butsuri-force',[
['質量2.0 kgの荷物にはたらく重力の大きさは？（重力加速度は9.8 m/s²）',[['2.0 N','kgは質量の単位です。力（N）にするには、重力加速度をかけます。'],['20 N',1],['0.20 N','割り算をしています。重力は、質量 × 重力加速度です。'],['12 N','足し算をしています。重力は、質量 × 重力加速度です。']],'W = mg = 2.0 × 9.8 = 19.6。有効数字2桁にして20 N。'],
['机の上で止まっている本が受ける力は？',[['重力だけ','本は机に触れています。重力だけなら、本は落ちてしまいます。'],['重力、垂直抗力、本が机を押す力','「本が机を押す力」を受けるのは机です。本の図には描きません。'],['垂直抗力だけ','重力を忘れています。触れていなくてもはたらく力です。'],['重力と垂直抗力',1]],'まず重力。次に、触れている机から垂直抗力。ほかに触れているものはありません。'],
['質量0.50 kgの物体を糸でつるすと、止まりました。糸の張力は？（重力加速度は9.8 m/s²）',[['4.9 N',1],['0.50 N','0.50は質量（kg）の数字です。まず重力 mg を求めましょう。'],['9.8 N','9.8は1 kgあたりの重力です。0.50 kgなので半分になります。'],['0 N','止まっているのは力がないからではなく、つり合っているからです。']],'張力と重力がつり合うので、T = mg = 0.50 × 9.8 = 4.9。'],
['床の上の重さ20 Nの箱を、糸で真上に5.0 Nで引きました。箱は動きません。垂直抗力は？',[['20 N','「垂直抗力はいつも重力と同じ」と思っていませんか。糸も箱を支えています。'],['25 N','25 Nになるのは、上から5.0 Nで押したときです。'],['15 N',1],['5.0 N','5.0 Nは糸が引く力です。残りを床が支えています。']],'上向きの合計 = 下向きの合計。N + 5.0 = 20 なので、N = 15。'],
['一定の速さでまっすぐ走る電車の床に、かばんが置いてあります。かばんが受ける力は？',[['重力、垂直抗力、進む向きの力','速さが変わらないなら、進む向きの力は必要ありません。前に押しているものもありません。'],['重力と垂直抗力',1],['重力、垂直抗力、後ろ向きの力','後ろ向きの力があれば、かばんはだんだん遅くなるはずです。'],['力は受けていない','合計は0ですが、力がないわけではありません。重力は必ずあります。']],'触れているのは床だけ。止まっているときと同じ、2つの力です。'],
['机の上の本について、「机が本を押す力」の反作用は？',[['本にはたらく重力','これは「つり合い」の相手です。どちらも本が受ける力なので、作用・反作用ではありません。'],['机にはたらく重力','作用・反作用は、2つの物体がお互いに及ぼす力です。「机が本を」の、机と本を入れかえます。'],['本が机を押す力',1],['本が地球を引く力','これは「地球が本を引く力」、つまり重力の反作用です。']],'「AがBを押す力」の反作用は「BがAを押す力」。主語と相手を入れかえるだけです。']]);
}
