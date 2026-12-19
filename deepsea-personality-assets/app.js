"use strict";
const QUESTIONS = [
 {title:"初対面の人がたくさんいる場所に行ったら？", options:["静かな場所で一人で過ごしたい","気の合いそうな一人と話す","声をかけられたら楽しく話す","自分からどんどん話しかける"]},
 {title:"みんなの注目を集める場面では？", options:["絶対に目立ちたくない","できれば裏方がいい","必要なら人前に出る","主役になれるとうれしい"]},
 {title:"旅行に行くとき、予定はどうする？", options:["その場の気分で決める","大まかにだけ決める","いくつか予定を立てておく","時間まできっちり決めておく"]},
 {title:"初めて見る不思議なものを発見！", options:["気にせず通り過ぎる","遠くから眺める","近くでよく観察する","気になってとことん調べる"]},
 {title:"友達が困っているとき、どうする？", options:["相手から頼まれるのを待つ","そっと見守る","話を聞いて手助けする","放っておけず、すぐ助けに行く"]},
 {title:"何も予定がない休日は？", options:["ひたすら寝ていたい","家で好きなことをしてのんびり","外に出たり趣味を楽しんだり","朝から活動して充実させたい"]},
 {title:"突然、予定が変わってしまったら？", options:["むしろ面白い！","少し驚くけど切り替えられる","しばらく落ち着かない","大丈夫か何度も確認してしまう"]},
 {title:"意見が食い違ったら、どうする？", options:["自分の意見は胸にしまう","相手の意見を優先する","自分の考えも伝えて話し合う","納得できるまで自分の意見を通す"]},
 {title:"難しい作業を頼まれたときは？", options:["無理ならすぐ手を引く","できる分だけやる","工夫して最後までやってみる","絶対にやり遂げたい！"]},
 {title:"思いどおりにいかないとき、気持ちは？", options:["あまり気にしない","少しへこむが落ち着いている","つい顔や態度に出る","すぐイライラしたり慌てたりする"]},
 {title:"毎日の過ごし方で大事なのは？", options:["決まったリズムを守ること","いつもの流れに少し変化を加えること","自分のペースで自由に過ごすこと","気分の赴くまま、予定に縛られないこと"]},
 {title:"一人で過ごす時間が長くなったら？", options:["むしろ心地いい","一人の時間も人との時間も好き","誰かに会いたくなってくる","すぐ仲間が恋しくなる"]}
];
// Values are ordered: sociability, visibility, planning, curiosity, care, activity,
// worry, assertiveness, persistence, emotional reactivity, freedom, desire for company.
const PROFILES = [
 [[2,1,1,1,3,1,1,1,2,0,2,2],"おおらかな包容力","周りに合わせすぎる前に、自分の好きなことも大切に。",14,"優しさと穏やかさが響き合う仲間。"],
 [[1,0,2,2,2,1,3,0,2,2,1,2],"丁寧な気配り","すべてを確認しなくても大丈夫。まず一歩進んでみよう。",1,"ゆったりした雰囲気が心配を和らげてくれそう。"],
 [[0,0,2,3,1,2,3,2,3,1,1,0],"抜群の観察力","気になることは調べつつ、ときには直感も信じてみよう。",19,"観察好き同士、不思議を一緒に発見できる。"],
 [[3,3,1,2,1,3,0,3,1,2,3,3],"人を楽しませる華やかさ","注目を集めるだけでなく、仲間の話にも光を当ててみよう。",10,"明るくにぎやかに盛り上がれる組み合わせ。"],
 [[1,2,2,1,1,1,3,3,2,2,1,2],"怖さに負けない勇気","強がらなくても大丈夫。頼れる相手には素直になろう。",1,"大らかな相手のそばなら無理に強がらずにいられる。"],
 [[1,0,3,1,2,3,2,2,3,1,0,1],"頼れる責任感","きちんと休む時間も、仕事の一部として大切にしよう。",9,"計画とルールを大事にする心強い仲間。"],
 [[0,0,0,1,1,0,0,1,1,0,3,0],"流されないマイペースさ","自分のリズムを守りつつ、たまには誰かと歩調を合わせてみよう。",20,"のんびり同士、無言で休める居心地のよさ。"],
 [[1,1,3,1,2,3,1,3,3,2,0,1],"最後までやり抜く根気","こだわりが強すぎるときは、別のやり方も試してみよう。",6,"責任感の強い同士、力を合わせて目標に向かえる。"],
 [[1,0,3,1,1,2,3,2,3,2,0,1],"正確さと計画性","想定外も新しい発見。完璧ではない日も楽しもう。",6,"生活のペースや計画を共有しやすい。"],
 [[3,2,0,2,2,2,1,2,1,3,3,3],"誰とでも話せる親しみやすさ","楽しく話したあとは、相手の話にも耳を傾けよう。",4,"楽しい話題が尽きないにぎやかな相棒。"],
 [[3,1,2,1,3,2,2,3,2,2,1,3],"周りを見守る面倒見のよさ","誰かを助ける前に、何を必要としているか聞いてみよう。",14,"お互いの気遣いが安心を生む仲間。"],
 [[1,3,2,1,0,2,0,3,2,1,2,0],"自分らしさを貫く自信","自分の魅力だけでなく、周りの長所にも気づけると素敵。",4,"自分を表現する楽しさを共有できる。"],
 [[2,2,1,1,1,2,2,3,1,3,2,3],"感情に正直なところ","カッとなったら深呼吸。寂しいときは言葉で伝えてみよう。",10,"明るい会話が気持ちをほぐしてくれそう。"],
 [[2,0,2,1,3,2,1,1,2,0,1,2],"困っている人を見逃さない優しさ","自分のための時間も確保して、無理なく優しくいよう。",11,"自然に支え合える、思いやりいっぱいの組み合わせ。"],
 [[0,0,1,1,1,1,3,0,1,2,1,1],"静かな場所で発揮する繊細さ","得意なことから少しずつ、自分の気持ちを表現してみよう。",2,"繊細さを理解し合い、安心して過ごせる。"],
 [[1,1,0,3,1,2,0,1,1,1,3,1],"豊かな想像力と自由な発想","思いついたアイデアを一つだけでも形にしてみよう。",19,"好奇心をきっかけに、新しい世界を楽しめる。"],
 [[0,0,1,2,0,0,0,2,2,0,2,0],"深く考える独自の視点","ときには頭の中の面白い考えを誰かに話してみよう。",7,"静かな時間を尊重し合える相棒。"],
 [[2,1,0,2,2,3,3,1,1,3,2,2],"素直さとすばやい行動力","急ぐときほど、一度立ち止まって確認してみよう。",6,"落ち着いた相棒から頼れる段取りを学べそう。"],
 [[2,1,0,3,1,3,0,2,3,2,3,1],"夢中になれる探究心","面白いものに集中しすぎたら、周囲にも目を配ってみよう。",3,"観察と探究が好きな、発見の絶えないコンビ。"],
 [[0,0,0,0,0,0,0,0,0,0,3,0],"力を抜くことが得意","小さな目標を一つだけ決めると、無理なく進めるよ。",7,"お互いのペースを邪魔せず、のんびりできる。"]
];
const $ = s=>document.querySelector(s);
let answers=Array(QUESTIONS.length).fill(null), step=0, currentResult=null;
function score(values){
 return PROFILES.map((p,i)=>({id:i+1,distance:p[0].reduce((sum,value,j)=>sum+(value-values[j])**2,0),exact:p[0].filter((value,j)=>value===values[j]).length})).sort((a,b)=>a.distance-b.distance||b.exact-a.exact||a.id-b.id)[0].id;
}
function view(name){
 for(const id of ["hero","quiz","result"]) $("#"+id).hidden=id!==name;
 $("#"+name).scrollIntoView({block:"start",behavior:"instant"});
}
function start(){
 answers=Array(QUESTIONS.length).fill(null);step=0;currentResult=null;view("quiz");renderQuestion();
}
function renderQuestion(){
 const q=QUESTIONS[step];
 $("#progress-label").textContent=(step+1)+" / "+QUESTIONS.length;
 $("#progress").style.width=((step+1)/QUESTIONS.length*100)+"%";
 $(".progress-track").setAttribute("aria-valuenow",step+1);
 $("#question-number").textContent="QUESTION "+String(step+1).padStart(2,"0");
 $("#question-title").textContent=q.title;
 $("#back").disabled=step===0;
 $("#choices").innerHTML=q.options.map((o,i)=>`<button class="choice" type="button" data-answer="${i}" aria-pressed="${answers[step]===i}"><span class="choice-key">${"ABCD"[i]}</span><span>${o}</span></button>`).join("");
 $("#choices").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
  answers[step]=Number(b.dataset.answer);
  $("#choices").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  $("#next").disabled=false;
 }));
 $("#next").disabled=answers[step]===null;
 $("#next").textContent=step===QUESTIONS.length-1?"診断結果を見る":"次の質問";
 $("#question-title").focus({preventScroll:true});
}
function card(c){return `<button class="creature-card" type="button" data-creature="${c.id}" aria-label="${c.name}の性格を見る"><img src="${c.image}" alt="" loading="lazy" width="900" height="600"><span class="card-body"><span class="card-no">NO. ${String(c.id).padStart(2,"0")}</span><span class="card-name">${c.name}</span><span class="card-type">${c.personality}</span></span></button>`}
function showCreature(id){
 const c=CREATURES[id-1];
 if(!c)return;
 $("#dialog-content").innerHTML=`<img class="dialog-art" src="${c.image}" alt="${c.name}の生態イラスト"><div class="dialog-body"><p class="eyebrow">NO. ${String(id).padStart(2,"0")}</p><h2 id="dialog-title">${c.name}</h2><span class="type-pill">${c.personality}</span><p>${c.personalityDesc}</p><p>${c.personalityExtra}</p><dl class="facts"><div class="fact"><dt>大きさ</dt><dd>${c.size}</dd></div><div class="fact"><dt>生息する深さ</dt><dd>${c.depth}</dd></div><div class="fact"><dt>食べ物</dt><dd>${c.food}</dd></div></dl></div>`;
 $("#creature-dialog").showModal();
}
function renderResult(){
 const id=score(answers), c=CREATURES[id-1], p=PROFILES[id-1], match=CREATURES[p[3]-1];
 currentResult=c;
 $("#result-content").innerHTML=`<div class="result-inner"><p class="eyebrow">PERSONALITY RESULT</p><div class="result-hero"><img src="${c.image}" alt="${c.name}の生態イラスト"><div class="result-copy"><p class="eyebrow">あなたはこのイキモノ！</p><p class="type-pill">${c.personality}</p><h2 id="result-name" tabindex="-1">${c.name}<br>タイプ</h2><p>${c.personalityDesc}</p><p>あなたには、<strong>${p[1]}</strong> という個性がありそうです。</p><button class="outline-button" type="button" data-creature="${id}">図鑑で詳しく見る</button></div></div><div class="result-info"><article class="info-box"><h3>あなたへのひとこと</h3><p>${p[2]}</p></article><article class="info-box"><h3>気が合いそうなイキモノ</h3><button class="compat" data-creature="${match.id}" type="button"><img src="${match.image}" alt=""><span><strong>${match.name}</strong><span>${p[4]}</span></span></button></article></div><div class="result-actions"><button class="primary" id="share" type="button">結果をシェアする</button><button class="outline-button" data-start type="button">もう一度診断する</button></div><p class="result-note">診断結果は12問の回答から最も近いキャラクターを選んだものです。</p></div>`;
 view("result");
 $("#result-name").focus({preventScroll:true});
 $("#share").addEventListener("click",shareResult);
}
let timer;
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>t.classList.remove("show"),3500)}
async function shareResult(){
 if(!currentResult)return;
 const url="https://11gor.com/deepsea-personality";
 const content="私は「"+currentResult.name+"」タイプ！ "+currentResult.personality+" #存在しないイキモノ図鑑 #深海生物性格診断";
 if(navigator.share){try{await navigator.share({title:"深海生物 性格診断",text:content,url});return}catch(e){if(e.name==="AbortError")return}}
 try{await navigator.clipboard.writeText(content+"\n"+url);toast("診断結果とページのURLをコピーしました。")}
 catch(e){const link="https://twitter.com/intent/tweet?text="+encodeURIComponent(content)+"&url="+encodeURIComponent(url);window.open(link,"_blank","noopener,noreferrer");}
}
function init(){
 $("#creature-grid").innerHTML=CREATURES.map(card).join("");
 document.addEventListener("click",e=>{
  const startButton=e.target.closest("[data-start]");if(startButton){start();return}
  const creatureButton=e.target.closest("[data-creature]");if(creatureButton){showCreature(Number(creatureButton.dataset.creature));return}
 });
 $("#next").addEventListener("click",()=>{if(answers[step]===null)return;if(step<QUESTIONS.length-1){step++;renderQuestion()}else renderResult()});
 $("#back").addEventListener("click",()=>{if(step>0){step--;renderQuestion()}});
 $("#quit").addEventListener("click",()=>{if(answers.some(a=>a!==null)&&!confirm("回答をリセットしてトップに戻りますか？"))return;view("hero")});
 $("#dialog-close").addEventListener("click",()=>$("#creature-dialog").close());
 $("#creature-dialog").addEventListener("click",event=>{if(event.target===$("#creature-dialog"))$("#creature-dialog").close()});
 $(".header .brand").addEventListener("click",()=>view("hero"));
}
if(typeof document!=="undefined")init();
if(typeof module!=="undefined") module.exports={QUESTIONS,PROFILES,score};
