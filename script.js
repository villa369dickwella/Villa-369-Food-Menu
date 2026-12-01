const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
const cart={},drawer=document.getElementById('cartDrawer'),backdrop=document.getElementById('cartBackdrop'),cartItems=document.getElementById('cartItems'),cartCount=document.getElementById('cartCount'),cartSubtotal=document.getElementById('cartSubtotal');
const money=n=>'Rs. '+Number(n).toLocaleString('en-US');
function openCart(){drawer.classList.add('open');backdrop.classList.add('show');drawer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeCart(){drawer.classList.remove('open');backdrop.classList.remove('show');drawer.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.getElementById('cartFab').addEventListener('click',openCart);document.getElementById('cartClose').addEventListener('click',closeCart);backdrop.addEventListener('click',closeCart);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});
function renderCart(){const entries=Object.entries(cart).filter(([,v])=>v.qty>0),count=entries.reduce((s,[,v])=>s+v.qty,0),sum=entries.reduce((s,[,v])=>s+v.price*v.qty,0);cartCount.textContent=count;cartSubtotal.textContent=money(sum);cartItems.innerHTML=entries.length?entries.map(([key,v])=>`<div class="cart-row"><div><h3>${v.name}</h3><div class="line-price">${money(v.price)} each · ${money(v.price*v.qty)}</div></div><div class="qty-controls"><button type="button" data-action="minus" data-key="${key}">−</button><span>${v.qty}</span><button type="button" data-action="plus" data-key="${key}">+</button></div></div>`).join(''):'<div class="cart-empty">Your cart is empty.<br><span>Add your favourite dishes to get started.</span></div>'}
document.querySelectorAll('.add-to-cart').forEach(btn=>btn.addEventListener('click',()=>{
 const name=btn.dataset.name,price=Number(btn.dataset.price);
 const selector=btn.parentElement.querySelector('.item-quantity');
 const selectedQty=Math.max(1,Math.min(8,parseInt(selector.value,10)||1));
 selector.value=selectedQty;
 if(!cart[name])cart[name]={name,price,qty:0};
 cart[name].qty+=selectedQty;
 renderCart();
 const oldText=btn.textContent;btn.textContent=`Added ${selectedQty} ✓`;
 setTimeout(()=>btn.textContent=oldText,1100);
}));
cartItems.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const v=cart[b.dataset.key];if(!v)return;v.qty+=b.dataset.action==='plus'?1:-1;if(v.qty<=0)delete cart[b.dataset.key];renderCart()});
document.getElementById('checkoutForm').addEventListener('submit',e=>{e.preventDefault();const entries=Object.values(cart).filter(v=>v.qty>0);if(!entries.length){alert('Please add at least one dish to your order.');return}const guest=document.getElementById('guestName').value.trim(),room=document.getElementById('roomNumber').value.trim(),note=document.getElementById('orderNote').value.trim(),total=entries.reduce((s,v)=>s+v.price*v.qty,0),lines=entries.map(v=>`• ${v.name} x ${v.qty} — ${money(v.price*v.qty)}`);const msg=['Hello Villa 369, I would like to place this food order.','',`Guest: ${guest}`,room?`Room / villa: ${room}`:'','Order:',...lines,'',`Subtotal: ${money(total)}`,note?`Note: ${note}`:'','Please confirm availability and the final order.'].filter(Boolean).join('\n');window.open('https://wa.me/94716455902?text='+encodeURIComponent(msg),'_blank','noopener')});
renderCart();