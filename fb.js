import {firebaseConfig} from './firebase-config.js';
if(firebaseConfig.apiKey){
const V='https://www.gstatic.com/firebasejs/10.12.2/';
const {initializeApp}=await import(V+'firebase-app.js');
const {getFirestore,collection,getDocs,doc,getDoc,addDoc,serverTimestamp}=await import(V+'firebase-firestore.js');
const db=getFirestore(initializeApp(firebaseConfig));
const $=s=>document.querySelector(s);
try{
 const snap=await getDocs(collection(db,'products'));const P={};snap.forEach(d=>P[d.id]=d.data());
 document.querySelectorAll('.card').forEach(c=>{const p=P[c.dataset.id];if(!p)return;
  if(p.active===false){c.remove();return}
  c.dataset.price=p.price;c.querySelector('.pr').innerHTML=(p.oldPrice?'<s>'+Number(p.oldPrice).toLocaleString('en-US')+'</s> ':'')+Number(p.price).toLocaleString('en-US')+' ج.م';
  if(p.img){c.dataset.img=p.img;c.querySelector('.ph img').src=p.img}
  if(p.stock<=0){const b=c.querySelector('.add');b.disabled=true;b.textContent='خلص';b.style.opacity=.5}
  else if(p.stock<=5){c.querySelector('.col').insertAdjacentHTML('afterend',`<p class="col" style="color:#a33">متبقي ${p.stock} بس</p>`)}});
}catch(e){console.warn(e)}
try{const b=(await getDoc(doc(db,'meta','batch'))).data();if(b){const left=Math.max(0,b.total-b.ordered);document.querySelector('.batch').hidden=false;$('#bl').textContent=left?`متبقي ${left} من ${b.total}`:'الدفعة الأولى خلصت';$('#bm').style.width=(left/b.total*100)+'%'}}catch(e){}
window.saveOrder=o=>addDoc(collection(db,'orders'),{...o,status:'new',createdAt:serverTimestamp()}).catch(console.warn);
}
