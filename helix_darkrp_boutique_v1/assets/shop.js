const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav-links');
menuBtn?.addEventListener('click',()=>nav.classList.toggle('open'));

const cartKey='helix_cart_v1';
let cart=JSON.parse(localStorage.getItem(cartKey)||'[]');
const cartItems=document.getElementById('cartItems');
const cartTotal=document.getElementById('cartTotal');
const checkoutBtn=document.getElementById('checkoutBtn');
function euro(n){return n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});} 
function save(){localStorage.setItem(cartKey,JSON.stringify(cart));}
function renderCart(){
  if(!cart.length){cartItems.innerHTML='<p class="muted">Ton panier est vide.</p>';cartTotal.textContent='0,00€';return;}
  cartItems.innerHTML=cart.map((item,i)=>`<div class="cart-line"><span>${item.name}</span><strong>${euro(item.price)}</strong><button type="button" data-remove="${i}">×</button></div>`).join('');
  cartTotal.textContent=euro(cart.reduce((s,i)=>s+i.price,0));
  document.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{cart.splice(Number(b.dataset.remove),1);save();renderCart();}));
}
document.querySelectorAll('.add-to-cart').forEach(btn=>btn.addEventListener('click',()=>{
  cart.push({name:btn.dataset.name,price:Number(btn.dataset.price)});save();renderCart();checkoutBtn.scrollIntoView({behavior:'smooth',block:'center'});
}));
document.getElementById('clearCart')?.addEventListener('click',()=>{cart=[];save();renderCart();});
document.getElementById('copyOrder')?.addEventListener('click',async()=>{
  const discord=document.getElementById('buyerDiscord').value||'Non renseigné';
  const steam=document.getElementById('buyerSteam').value||'Non renseigné';
  const note=document.getElementById('buyerNote').value||'Aucun message';
  const total=cart.reduce((s,i)=>s+i.price,0);
  const order=`Commande boutique Hélix Roleplay\nDiscord: ${discord}\nSteamID: ${steam}\nProduits:\n${cart.map(i=>'- '+i.name+' : '+euro(i.price)).join('\n')}\nTotal: ${euro(total)}\nNote: ${note}`;
  try{await navigator.clipboard.writeText(order);alert('Récapitulatif copié ! Colle-le dans un ticket Discord.');}catch(e){alert(order);}
});
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
renderCart();
