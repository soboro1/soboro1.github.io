// 練習問題の共通部品。data は [問題, [[選択肢, 間違いの説明 または 1=正解], ...], 考え方] の配列
window.makeQuiz=(list,score,reset,key,Q)=>{
let ans={};try{ans=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(ans))}catch(e){}};
const mark=i=>{const li=list.children[i],k=ans[i],c=Q[i][1][k],ok=c&&c[1]===1;
li.querySelectorAll('.ch button').forEach((b,j)=>b.className=j===k?(ok?'good':'bad'):'');
const p=li.querySelector('.fb');p.className='fb'+(ok?' y':'');
p.innerHTML=c?ok?`<b>正解。</b>${Q[i][2]}`:`<b>おしい。</b>${c[1]}`:'';
score.textContent=`${Q.length}問中 ${Q.filter((q,n)=>q[1][ans[n]]?.[1]===1).length}問 正解`};
const draw=()=>{list.innerHTML=Q.map((q,i)=>`<li><h3>問${i+1}　${q[0]}</h3><div class="ch">${q[1].map((c,j)=>`<button data-i="${i}" data-j="${j}">${c[0]}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><details><summary>考え方を見る</summary><p>${q[2]}</p></details></li>`).join('');Q.forEach((q,i)=>mark(i))};
list.onclick=e=>{const d=e.target.dataset;if(d.j){ans[d.i]=+d.j;save();mark(+d.i)}};
reset.onclick=()=>{ans={};save();draw();list.scrollIntoView()};
draw()};
