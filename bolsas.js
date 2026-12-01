// Edita únicamente estos datos para actualizar el catálogo.
// WhatsApp: número internacional sin + ni espacios (México: 52 seguido de 10 dígitos).
const whatsappBolsas = "";
const bolsas = [
  { codigo: "LOVE-001", nombre: "Bolsa 01", foto: "", precio: null, estado: "pendiente", medidas: "", material: "", colores: "", especificaciones: "" },
  { codigo: "LOVE-002", nombre: "Bolsa 02", foto: "", precio: null, estado: "pendiente", medidas: "", material: "", colores: "", especificaciones: "" },
  { codigo: "LOVE-003", nombre: "Bolsa 03", foto: "", precio: null, estado: "pendiente", medidas: "", material: "", colores: "", especificaciones: "" },
  { codigo: "LOVE-004", nombre: "Bolsa 04", foto: "", precio: null, estado: "pendiente", medidas: "", material: "", colores: "", especificaciones: "" },
  { codigo: "LOVE-005", nombre: "Bolsa 05", foto: "", precio: null, estado: "pendiente", medidas: "", material: "", colores: "", especificaciones: "" }
];
// estado: "disponible", "pedido" o "pendiente". Precio en MXN.
(() => {
const grid = document.getElementById("bolsas-grid");
if (!grid) return;
const el = (tag, cls, value) => { const n = document.createElement(tag); if(cls) n.className=cls; if(value) n.textContent=value; return n; };
for(const b of bolsas){
 const card=el("article","product-card"); card.id=b.codigo;
 if(b.foto){const img=el("img"); img.src=b.foto; img.alt=b.nombre; img.loading="lazy"; img.style.cssText="width:100%;aspect-ratio:4/3;object-fit:contain;background:#faf3eb"; card.append(img);}
 else {const p=el("div","","Fotografía pendiente");p.style.cssText="aspect-ratio:4/3;display:grid;place-items:center;background:#f6ece3;color:#79695e";card.append(p);}
 const body=el("div","product-body"), tags=el("div","tag-row");
 tags.append(el("span","",b.codigo),el("span","",({disponible:"Disponible",pedido:"Sobre pedido",pendiente:"Por confirmar"})[b.estado]||"Por confirmar"));body.append(tags,el("h3","",b.nombre));
 const price=el("div","price-stack");price.append(el("strong","",b.precio===null?"Precio por confirmar":new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(b.precio)+" MXN"));body.append(price);
 for(const [label,value] of [["Medidas",b.medidas],["Material",b.material],["Colores",b.colores],["Especificaciones",b.especificaciones]]){const p=el("p");p.append(el("strong","",label+": "),document.createTextNode(value||"Por confirmar"));body.append(p);}
 const actions=el("div","product-actions");
 if(/^\d{10,15}$/.test(whatsappBolsas)){const a=el("a","buy-link","Pedir por WhatsApp");const url=new URL(location.href);url.hash=b.codigo;a.href="https://wa.me/"+whatsappBolsas+"?text="+encodeURIComponent("Hola, Estambres LOVE. Me interesa "+b.nombre+" ("+b.codigo+"). ¿Me pueden confirmar disponibilidad y entrega? "+url.href);a.target="_blank";a.rel="noopener noreferrer";actions.append(a);}
 else {const btn=el("button","buy-link","Pedir por WhatsApp");btn.disabled=true;btn.title="Número de WhatsApp pendiente de configurar";actions.append(btn);body.append(el("p","purchase-note","WhatsApp pendiente de configurar."));}
 body.append(actions);card.append(body);grid.append(card);
}
})();
