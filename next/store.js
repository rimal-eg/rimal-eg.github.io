export const CATS={classic:'كلاسيك',sneakers:'سنيكرز',accessories:'اكسسوارات'};
export const KIND={classic:'S',sneakers:'W',accessories:'A'};
export const imgSrc=s=>{s=String(s||'');return /^(data:|https?:)/.test(s)?s:s.replace(/^img\//,'')};
export const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const sortProducts=a=>a.slice().sort((x,y)=>((x.order||0)-(y.order||0))||String(x.id).localeCompare(String(y.id),undefined,{numeric:true}));
const fmt=n=>Number(n||0).toLocaleString('en-US');
export function cardHTML(p){
 const sizes=(p.sizes&&p.sizes.length)?p.sizes:['مقاس واحد'];
 const opts=sizes.map((s,n)=>`<button type="button" class="sz${n==0?' on':''}">${esc(s)}</button>`).join('');
 const im=imgSrc(p.img),out=+p.stock<=0;
 const low=(+p.stock>0&&+p.stock<=5)?`<p class="col" style="color:#a33">متبقي ${+p.stock} بس</p>`:'';
 const old=(+p.oldPrice>+p.price)?`<s>${fmt(p.oldPrice)}</s> `:'';
 return `<article class="card" data-page="${esc(p.page)}" data-id="${esc(p.id)}" data-name="${esc(p.nameAr)}" data-price="${+p.price}" data-img="${esc(im)}">
<div class="ph"><img src="${esc(im)}" alt="${esc(p.nameAr)}" loading="lazy"></div><div class="ci"><span class="en">${esc(p.nameEn)}</span><h3>${esc(p.nameAr)}</h3><p class="col">${esc(p.color)}</p>${low}
<div class="sizes">${opts}</div><div class="row"><b class="pr">${old}${fmt(p.price)} ج.م</b><button class="add" onclick="addItem(this)"${out?' disabled style="opacity:.5"':''}>${out?'خلص':'أضف للسلة'}</button></div></div></article>`}
