const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),P=new URLSearchParams(location.search);
window.dataLayer=window.dataLayer||[];const track=(event,d={})=>dataLayer.push({event,...d});
const T={tijera:"Tijera",articulada:"Articulada",telescopica:"Telescópica"},nom=e=>`Plataforma ${T[e.cat].toLowerCase()} ${e.modelo}`;
const fig=(f,a)=>`<figure class="ph" data-f="${f}"><img src="${f}" alt="${a}" loading="lazy" onerror="this.remove()"></figure>`;
const wa=m=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
const acc=e=>`<div class="acc"><a class="btn" href="cotizar.html?eq=${e.id}" data-ev="click_cotizar">Cotizar este equipo</a><a class="btn ln" data-ev="click_whatsapp" target="_blank" rel="noopener" href="${wa("Hola, consulto por "+nom(e))}">WhatsApp</a></div>`;
const specs=e=>`<dl>${[["Marca",e.marca],["Modelo",e.modelo],["Tipo",T[e.cat]],["Altura de trabajo",e.altura],["Capacidad de carga",e.carga],["Energía",e.energia]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
$("#menu").onclick=ev=>ev.target.setAttribute("aria-expanded",$("nav").classList.toggle("open"));
$$("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
document.addEventListener("click",e=>{const a=e.target.closest("[data-ev]");if(a)track(a.dataset.ev,{texto:a.textContent})});
if($("#lista")){const q=$("#q"),c=$("#fc"),o=$("#fo");c.value=P.get("cat")||"";
const ver=()=>{const t=q.value.toLowerCase(),r=EQUIPOS.filter(e=>(e.marca+" "+e.modelo).toLowerCase().includes(t)&&(!c.value||e.cat==c.value)&&(!o.value||e.op==o.value));
$("#lista").innerHTML=r.map(e=>`<article>${fig(e.foto,nom(e))}<h3>${nom(e)}</h3>${specs(e)}<a class="btn ln" href="equipo.html?id=${e.id}">Ver detalles</a>${acc(e)}</article>`).join("")||"<p>No hay equipos con esos filtros. Cambia la búsqueda o la categoría.</p>"};
[q,c,o].forEach(x=>x.oninput=ver);ver()}
if($("#ficha")){const e=EQUIPOS.find(x=>x.id==P.get("id"))||EQUIPOS[0];track("ver_ficha",{equipo:e.modelo});
$("#ficha").innerHTML=`<p class="aviso">Ficha con datos de ejemplo.</p><h1>${nom(e)}</h1><div class="split"><div id="gal">${fig(e.foto,nom(e))}<div class="thumbs">${fig("foto19.jpg","Equipo en bodega")}${fig("foto20.jpg","Controles del equipo")}</div></div><div>${specs(e)}<p>Plataforma elevadora para acceder a zonas de trabajo en altura.</p><h3>Aplicaciones</h3><p>Mantenimiento industrial, instalaciones, bodegas y construcción.</p><h3>Operación</h3><p>Uso ${e.op.toLowerCase()}. Condiciones de operación por confirmar según el modelo real.</p>${acc(e)}</div></div>`}
const f=$("form");if(f){const e=EQUIPOS.find(x=>x.id==P.get("eq"));
if(e){f.equipo.value=nom(e);f.categoria.value="Plataforma "+T[e.cat].toLowerCase();$("#origen").hidden=false;$("#origen").textContent="Cotizando: "+nom(e)+" (ejemplo)"}
if(P.get("tipo")&&f.tipo)f.tipo.value=P.get("tipo");
f.onsubmit=ev=>{ev.preventDefault();let mal;[...f.elements].filter(x=>x.name).forEach(x=>{const m=x.required&&(x.type=="checkbox"?!x.checked:!x.value.trim())?"Completa este campo":x.type=="email"&&!/^\S+@\S+\.\S+$/.test(x.value)?"Escribe un correo válido, por ejemplo nombre@empresa.cl":x.type=="tel"&&x.value.replace(/\D/g,"").length<8?"Escribe al menos 8 dígitos":"";x.closest("label").querySelector("em").textContent=m;x.setAttribute("aria-invalid",!!m);if(m&&!mal)mal=x});
if(mal)return mal.focus();track("envio_formulario");f.querySelector(".ok").hidden=false;f.reset()}}
