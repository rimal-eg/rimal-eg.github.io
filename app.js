let cart=JSON.parse(localStorage.rimal||'[]');const $=s=>document.querySelector(s),SHIP=0;
const save=()=>{localStorage.rimal=JSON.stringify(cart);render()};
document.querySelectorAll('.sizes').forEach(g=>g.addEventListener('click',e=>{if(e.target.classList.contains('sz')){g.querySelectorAll('.sz').forEach(x=>x.classList.remove('on'));e.target.classList.add('on')}}));
function addItem(b){const c=b.closest('.card'),s=c.querySelector('.sz.on').textContent,k=c.dataset.id+'|'+s,f=cart.find(x=>x.k==k);
f?f.q++:cart.push({k,name:c.dataset.name,s,p:+c.dataset.price,img:c.dataset.img,q:1});save();openCart()}
function chg(k,d){const f=cart.find(x=>x.k==k);f.q+=d;cart=cart.filter(x=>x.q>0);save()}
function render(){$('#cc').textContent=cart.reduce((a,x)=>a+x.q,0);
$('#items').innerHTML=cart.length?cart.map(x=>`<div class="it"><img src="${x.img}" alt=""><div><b>${x.name}</b><br>مقاس ${x.s} · ${x.p.toLocaleString('ar-EG')} ج.م</div><button onclick="chg('${x.k}',-1)">−</button><span>${x.q}</span><button onclick="chg('${x.k}',1)">+</button></div>`).join(''):'<p style="padding:30px 0;text-align:center;color:#888">السلة فاضية</p>';
$('#tot').textContent=total().toLocaleString('ar-EG')+' ج.م'}
const total=()=>cart.reduce((a,x)=>a+x.p*x.q,0)+SHIP;
function openCart(){closeAll();$('#cart').classList.add('on');$('#ov').classList.add('on')}
function openCheckout(){if(!cart.length)return;closeAll();$('#co').classList.add('on');$('#ov').classList.add('on')}
function closeAll(){['#cart','#co','#nt','#ov'].forEach(s=>$(s).classList.remove('on'))}
function place(e){e.preventDefault();const d=new FormData($('#f')),
t=`طلب جديد من RIMAL%0Aالاسم: ${d.get('n')}%0Aالموبايل: ${d.get('p')}%0Aالمحافظة: ${d.get('g')}%0Aالعنوان: ${d.get('a')}%0A%0A`+cart.map(x=>`${x.name} (مقاس ${x.s}) × ${x.q}`).join('%0A')+`%0Aالإجمالي: ${total()} ج.م (كاش عند الاستلام)`;
window.open(`https://wa.me/${WA}?text=${t}`,'_blank');if(window.saveOrder)window.saveOrder({name:d.get('n'),phone:d.get('p'),gov:d.get('g'),addr:d.get('a'),items:cart.map(x=>({id:x.k.split('|')[0],name:x.name,size:x.s,q:x.q,price:x.p})),total:total()});cart=[];localStorage.rimal='[]';render();$('#f').hidden=true;$('#ok').hidden=false;return false}
fetch('batch.json?'+Date.now()).then(r=>r.json()).then(b=>{const left=Math.max(0,b.total-b.ordered);$('#bl').textContent=left?`متبقي ${left} من ${b.total}`:'الدفعة الأولى خلصت';$('#bm').style.width=(left/b.total*100)+'%'}).catch(()=>{document.querySelector('.batch').hidden=true});
let nm='';function openNotify(m){nm=m;closeAll();$('#nm').textContent='الموديل: '+m;$('#nt').classList.add('on');$('#ov').classList.add('on')}
function notify(e){e.preventDefault();const d=new FormData($('#nf'));window.open(`https://wa.me/${WA}?text=${encodeURIComponent('ابلغوني لما ينزل: '+nm+'\nالاسم: '+d.get('n')+'\nالموبايل: '+d.get('p'))}`,'_blank');closeAll();return false}
render();
