const products=[
{id:1,name:"Brinquedo mordedor",category:"brinquedos",description:"Diversão para gastar energia.",price:39.9,image:"https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=80",tag:"MAIS QUERIDO"},
{id:2,name:"Caminha aconchego",category:"conforto",description:"Um cantinho só dele.",price:129.9,image:"https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=700&q=80",tag:"CONFORTO"},
{id:3,name:"Coleira passeio",category:"passeio",description:"Para explorar com segurança.",price:54.9,image:"https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",tag:"DIA A DIA"},
{id:4,name:"Bolinha divertida",category:"brinquedos",description:"A brincadeira não tem hora.",price:24.9,image:"https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=80",tag:"DIVERSÃO"}
];
const money=value=>value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const grid=document.querySelector("#product-grid");
const cart={};
function renderProducts(filter="todos"){
 const shown=products.filter(p=>filter==="todos"||p.category===filter);
 grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-foot"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="Adicionar ${p.name}">+</button></div></div></article>`).join("");
}
function renderCart(){
 const entries=Object.entries(cart).filter(([,qty])=>qty>0);
 const count=entries.reduce((sum,[,qty])=>sum+qty,0);
 document.querySelector("#cart-count").textContent=count;
 document.querySelector("#cart-items").innerHTML=entries.length?entries.map(([id,qty])=>{const p=products.find(item=>item.id===Number(id));return `<div class="cart-line"><span>${p.name} × ${qty}</span><strong>${money(p.price*qty)}</strong><button data-remove="${id}" aria-label="Remover ${p.name}">Remover</button></div>`}).join(""):'<p class="empty-cart">Sua sacola está esperando por fofuras. 🐾</p>';
 document.querySelector("#cart-total").textContent=money(entries.reduce((sum,[id,qty])=>sum+products.find(p=>p.id===Number(id)).price*qty,0));
}
grid.addEventListener("click",event=>{const button=event.target.closest("[data-add]");if(!button)return;const id=button.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();button.textContent="✓";setTimeout(()=>button.textContent="+",700)});
document.querySelector("#cart-items").addEventListener("click",event=>{const button=event.target.closest("[data-remove]");if(!button)return;delete cart[button.dataset.remove];renderCart()});
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");button.classList.add("active");renderProducts(button.dataset.filter)}));
const overlay=document.querySelector("#cart-overlay");
function toggleCart(open){overlay.classList.toggle("open",open);overlay.setAttribute("aria-hidden",String(!open));document.body.style.overflow=open?"hidden":""}
document.querySelector("#cart-toggle").addEventListener("click",()=>toggleCart(true));
document.querySelector("#cart-close").addEventListener("click",()=>toggleCart(false));
overlay.addEventListener("click",event=>{if(event.target===overlay)toggleCart(false)});
document.addEventListener("keydown",event=>{if(event.key==="Escape")toggleCart(false)});
document.querySelector("#checkout").addEventListener("click",()=>{const entries=Object.entries(cart).filter(([,qty])=>qty>0);if(!entries.length){alert("Adicione pelo menos um produto à sacola.");return}const summary=entries.map(([id,qty])=>{const p=products.find(item=>item.id===Number(id));return `${p.name} x${qty} — ${money(p.price*qty)}`}).join("\n");alert("Seu pedido está montado!\n\n"+summary+"\n\nPara receber pedidos, configure um link de WhatsApp no script.js.");});
document.querySelector("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();