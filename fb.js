import {firebaseConfig} from './firebase-config.js';
import {cardHTML,sortProducts} from './store.js';
if(firebaseConfig.apiKey){
const V='https://www.gstatic.com/firebasejs/10.12.2/';
const {initializeApp}=await import(V+'firebase-app.js');
const {getFirestore,collection,getDocs,addDoc,serverTimestamp}=await import(V+'firebase-firestore.js');
const db=getFirestore(initializeApp(firebaseConfig));
try{
 const snap=await getDocs(collection(db,'products'));
 const all=snap.docs.map(d=>({...d.data(),id:d.id}));
 const grid=document.querySelector('main.grid[data-page]');
 if(grid&&all.length){
  const page=grid.dataset.page,list=sortProducts(all.filter(p=>p.page===page&&p.active!==false));
  grid.innerHTML=list.length?list.map(cardHTML).join(''):'<div class="soonbox"><h3>قريبا</h3><p>بنجهز موديلات جديدة. تابعنا على واتساب.</p></div>';
 }
}catch(e){console.warn(e)}
window.saveOrder=o=>addDoc(collection(db,'orders'),{...o,status:'new',createdAt:serverTimestamp()}).catch(console.warn);
}
