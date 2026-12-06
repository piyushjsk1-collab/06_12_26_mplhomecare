
const WHATSAPP_CONFIG={number:"91XXXXXXXXXX",defaultMessage:"Hi! I found MPL Home Care and would like to know more about your services."};
function wa(message=WHATSAPP_CONFIG.defaultMessage){const n=WHATSAPP_CONFIG.number.replace(/\D/g,"");if(n.includes("X")||n.length<10){alert("Please add your WhatsApp number in the WHATSAPP_CONFIG setting in assets/script.js.");return;}window.open(`https://wa.me/${n}?text=${encodeURIComponent(message)}`,"_blank","noopener");}
document.querySelectorAll("[data-wa]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();wa(el.dataset.message||WHATSAPP_CONFIG.defaultMessage)}));
const menu=document.querySelector(".menu"),links=document.querySelector(".navlinks");if(menu&&links)menu.addEventListener("click",()=>links.classList.toggle("open"));
const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add("show");observer.unobserve(x.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(x=>observer.observe(x));
const form=document.querySelector("[data-contact-form]");if(form)form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);wa(`Hi MPL Home Care, my name is ${d.get("name")}. Phone: ${d.get("phone")}. Service: ${d.get("service")}. Message: ${d.get("message")||"Please contact me."}`)});
