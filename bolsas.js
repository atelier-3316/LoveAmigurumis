// Edita únicamente estos datos para actualizar el catálogo.
// WhatsApp: número internacional sin + ni espacios (México: 52 seguido de 10 dígitos).
const whatsappBolsas = "528711082864";
const bolsas = [
  { codigo: "LOVE-001", nombre: "Trapillo mezclilla", foto: "assets/modelo-01.png", precio: 1200, estado: "pendiente", medidas: "34 × 25 cm (por confirmar)", descripcion: "Bolsa de trapillo mezclilla en tono oscuro, con cadena dorada, asa tejida y borla lateral." },
  { codigo: "LOVE-002", nombre: "Trapillo vinipiel", foto: "assets/modelo-02.png", precio: 1500, estado: "pendiente", medidas: "22 × 16 cm", descripcion: "Bolsa de trapillo vinipiel en tono caramelo, con textura tejida y borlas laterales." },
  { codigo: "LOVE-003", nombre: "Trapillo animal print", foto: "assets/modelo-03.png", precio: 450, estado: "pendiente", medidas: "14 × 13 cm", descripcion: "Bolsa pequeña de trapillo animal print en tonos naranja y café, con solapa y broche dorado." },
  { codigo: "LOVE-004", nombre: "Trapillo poliéster", foto: "assets/modelo-04.png", precio: 1000, estado: "pendiente", medidas: "27 × 16 cm", descripcion: "Bolsa azul de trapillo poliéster con cadena de eslabones multicolor y pompón gris." },
  { codigo: "LOVE-005", nombre: "Bolsa de Granny XL", foto: "assets/modelo-05.png", precio: 2000, estado: "pendiente", medidas: "50 × 42 cm", descripcion: "Bolsa XL de crochet con motivo granny en negro, crema, verde, café y rojo, con asas negras." }
];
// estado: "disponible", "pedido" o "pendiente". Precio en MXN.
(() => {
const grid = document.getElementById("bolsas-grid");
if (!grid) return;
const el = (tag, cls, value) => { const n = document.createElement(tag); if(cls) n.className=cls; if(value) n.textContent=value; return n; };
for(const b of bolsas){
 const card=el("article","product-card"); card.id=b.codigo;
 if(b.foto){const img=el("img"); img.src=b.foto; img.alt=b.nombre; img.loading="lazy"; img.style.cssText="width:100%;display:block;aspect-ratio:3/4;object-fit:contain;background:#faf3eb"; card.append(img);}
 else {const p=el("div","","Fotografía pendiente");p.style.cssText="aspect-ratio:4/3;display:grid;place-items:center;background:#f6ece3;color:#79695e";card.append(p);}
 const body=el("div","product-body"), tags=el("div","tag-row");
 tags.append(el("span","",b.codigo),el("span","",({disponible:"Disponible",pedido:"Sobre pedido",pendiente:"Por confirmar"})[b.estado]||"Por confirmar"));body.append(tags,el("h3","",b.nombre));
 const price=el("div","price-stack");price.append(el("strong","",b.precio===null?"Precio por confirmar":new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(b.precio)+" MXN"));body.append(price);
 body.append(el("p", "", b.descripcion));
 const dimensions = el("p");
 dimensions.append(el("strong", "", "Medidas: "), document.createTextNode(b.medidas));
 body.append(dimensions);
 const actions=el("div","product-actions");
 if(/^\d{10,15}$/.test(whatsappBolsas)){
   const a = el("a", "buy-link", "Consultar por WhatsApp");
   const modelo = b.codigo.slice(-2);
   const mensaje = `Hola, Estambres LOVE. Me interesa el Modelo ${modelo}, ${b.nombre}. ¿Me pueden confirmar disponibilidad y entrega?`;
   a.href = `https://wa.me/${whatsappBolsas}?text=${encodeURIComponent(mensaje)}`;
   a.target = "_blank";
   a.rel = "noopener noreferrer";
   actions.append(a);
 }
 else {const btn=el("button","buy-link","Pedir por WhatsApp");btn.disabled=true;btn.title="Número de WhatsApp pendiente de configurar";actions.append(btn);body.append(el("p","purchase-note","WhatsApp pendiente de configurar."));}
 body.append(actions);card.append(body);grid.append(card);
}
})();
