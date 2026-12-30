const PRODUCTS={fish:{name:"Little Ocean Fish Necklace",price:455,original:650},flower:{name:"Bloom & Blossom Necklace",price:315,original:450}};
const CART_KEY="pupuns-cart-v1";
let cart={};
try{cart=JSON.parse(localStorage.getItem(CART_KEY)||"{}")||{}}catch{cart={}}
const $=s=>document.querySelector(s);
const money=n=>"₹"+n.toLocaleString("en-IN");
const totalQty=()=>Object.values(cart).reduce((a,b)=>a+b,0);
function saveCart(){localStorage.setItem(CART_KEY,JSON.stringify(cart));renderCart()}
function renderCart(){
 const count=totalQty();["#cart-count","#basket-count"].forEach(s=>{if($(s))$(s).textContent=count});
 const items=$("#cart-items"),total=$("#cart-total"),order=$("#whatsapp-order");
 if(!items)return;
 const entries=Object.entries(cart).filter(([id,q])=>PRODUCTS[id]&&q>0);
 const sum=entries.reduce((a,[id,q])=>a+PRODUCTS[id].price*q,0);
 if(total)total.textContent=money(sum);if(order)order.disabled=!entries.length;
 if(!entries.length){items.innerHTML='<p class="empty-cart">Your basket is waiting for a little treasure.</p>';return}
 items.replaceChildren();
 entries.forEach(([id,q])=>{
  const p=PRODUCTS[id],row=document.createElement("div");row.className="cart-item";
  const info=document.createElement("div"),name=document.createElement("strong"),meta=document.createElement("small");
  name.textContent=p.name;meta.textContent=`Qty ${q} · ${money(p.price*q)}`;info.append(name,meta);
  const remove=document.createElement("button");remove.className="remove-item";remove.type="button";remove.textContent="Remove";remove.addEventListener("click",()=>{delete cart[id];saveCart()});
  row.append(info,remove);items.append(row);
 });
}
function openWhatsApp(ids){
 const entries=ids.map(id=>[id,cart[id]||1]).filter(([id,q])=>PRODUCTS[id]&&q>0);
 if(!entries.length)return;
 const sum=entries.reduce((a,[id,q])=>a+PRODUCTS[id].price*q,0);
 const lines=entries.map(([id,q])=>`• ${PRODUCTS[id].name} — Quantity: ${q} — ${money(PRODUCTS[id].price*q)}`);
 const msg=["Hello PUPUNS! I'd like to place an order:","",...lines,"",`Total: ${money(sum)}`,"Please confirm availability and delivery details. Thank you!"].join("\n");
 window.open("https://wa.me/916290213974?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
}
document.querySelectorAll("[data-add]").forEach(button=>button.addEventListener("click",()=>{
 const id=button.dataset.add,input=button.closest(".product-card").querySelector(".quantity");
 const qty=Math.max(1,Math.min(20,Number.parseInt(input.value,10)||1));input.value=qty;
 cart[id]=(cart[id]||0)+qty;button.closest(".product-card").classList.add("in-cart");saveCart();
 button.textContent="Added ✓";setTimeout(()=>button.textContent="Add to cart",1100);
}));
document.querySelectorAll("[data-order]").forEach(button=>button.addEventListener("click",()=>{
 const id=button.dataset.order,card=button.closest(".product-card"),input=card.querySelector(".quantity");
 const qty=Math.max(1,Math.min(20,Number.parseInt(input.value,10)||1));cart[id]=(cart[id]||0)+qty;saveCart();openWhatsApp([id]);
}));
const drawer=$("#basket-drawer"),scrim=$("#drawer-scrim");
function setDrawer(open){if(!drawer)return;drawer.classList.toggle("open",open);scrim.classList.toggle("show",open);drawer.setAttribute("aria-hidden",String(!open))}
$("#basket-toggle")?.addEventListener("click",()=>setDrawer(true));
$("#basket-close")?.addEventListener("click",()=>setDrawer(false));
scrim?.addEventListener("click",()=>setDrawer(false));
$("#whatsapp-order")?.addEventListener("click",()=>openWhatsApp(Object.keys(cart)));
$("#year")&&($("#year").textContent=new Date().getFullYear());
document.querySelectorAll(".product-detail-add").forEach(button=>button.addEventListener("click",()=>{
 const id=button.dataset.product,input=$("#detail-quantity"),qty=Math.max(1,Math.min(20,Number.parseInt(input?.value,10)||1));
 cart[id]=(cart[id]||0)+qty;saveCart();button.textContent="Added to basket ✓";setDrawer(true);
}));
document.querySelectorAll(".product-detail-order").forEach(button=>button.addEventListener("click",()=>{
 const id=button.dataset.product,input=$("#detail-quantity"),qty=Math.max(1,Math.min(20,Number.parseInt(input?.value,10)||1));
 cart[id]=qty;saveCart();openWhatsApp([id]);
}));
renderCart();
/* Product image zoom lightbox — used on individual product pages */
const lightbox=$("#image-lightbox"),lightboxImage=$("#lightbox-image");
function closeLightbox(){if(!lightbox)return;lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");if(lightboxImage)lightboxImage.removeAttribute("src");document.body.style.overflow=""}
document.querySelectorAll(".detail-photo img").forEach(img=>img.addEventListener("click",()=>{
 if(!lightbox||!lightboxImage)return;
 lightboxImage.src=img.currentSrc||img.src;lightboxImage.alt=img.alt;
 lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}));
$("#lightbox-close")?.addEventListener("click",closeLightbox);
lightbox?.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox()});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeLightbox()});
