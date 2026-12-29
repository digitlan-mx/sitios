/* Datos de Ahogadas el Chino: los usan la página principal y la de /pedir.
   Cambia aquí el WhatsApp, el menú, la dirección, el horario y las fotos.
   Al cambiarlo, sube también el número ?v= en index.html y pedir/index.html
   para que a todos les cargue la versión nueva. */
/* ====== FOTOS DE LA GALERÍA (editar aquí) ======
   Sube la foto a la carpeta fotos/ y agrega una línea:
   {f:"archivo.jpg", alt:"qué se ve en la foto", cat:"Tortas"}
   Categorías: "Tortas", "Tacos", "Torteros", "La abuela", "El local"
   destacada:true = se usa también en "La receta de la abuela" (la primera que la tenga) */
const FOTOS = [
  {f:"1.jpg", alt:"Torta ahogada en plato de barro", cat:"Tortas", destacada:true},
  {f:"2.jpg", alt:"Tacos dorados ahogados con col y limón", cat:"Tacos"},
];
const INSTAGRAM_URL = "https://www.instagram.com/ahogadaselchino/";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597297515122";
/* ====== DATOS DEL NEGOCIO (editar aquí) ====== */
const WA = "523327025813";              // WhatsApp con 52 + 10 dígitos, sin espacios
const PHONE_TXT = "33 2702 5813";
const ADDRESS = "C. Fresno 1757 esquina Olmo, Col. del Fresno, 44909 Guadalajara, Jal.";
const HOURS = "Todos los días de 9 a.m. a 5 p.m.";
const MAPS = "https://maps.app.goo.gl/doWhHBBceiTgPe1q9";
/* AVISO: ventanita al entrar a la página principal (sale una vez por visita).
   Para quitarla cambia activa a false */
const AVISO = {activa:true, t:"¡Ya abrimos los lunes!", d:"Te esperamos de 9 a.m. a 5 p.m."};
/* PROMO: para quitarla de todo el sitio cambia activa a false.
   hasta: último día de la promo, "AAAA-MM-DD"; vacío = sin fecha de fin */
const PROMO = {activa:true, hasta:"", id:"navidad", n:"Paquete Navideño", d:"1 torta ahogada, 2 tacos dorados con carne y 1 refresco", p:125};
const PROMO_VIGENTE = PROMO.activa && (!PROMO.hasta || new Date() <= new Date(PROMO.hasta + "T23:59:59"));
const MENU = [
  ...(PROMO_VIGENTE ? [{cat:"Promo de Navidad", items:[PROMO]}] : []),
  {cat:"Pa' comer", items:[
    {id:"torta", n:"Torta ahogada", d:"Birote salado con carnitas, buche o lengua y la receta de la abuela", p:80},
    {id:"tortapc", n:"Torta de panza o cachete", d:"Dinos cuál quieres al hacer tu pedido", p:85},
    {id:"tds", n:"Taco dorado sencillo", d:"Sin carne", p:12},
    {id:"tdc", n:"Taco dorado c/carne", d:"De la carne que quieras", p:22},
    {id:"tb", n:"Taco blando", d:"Tortilla recién hecha, de la carne que quieras", p:22},
    {id:"tos", n:"Tostada", p:25},
    {id:"qs", n:"Quesadilla sencilla", p:20},
    {id:"qc", n:"Quesadilla con carne", d:"De la carne que quieras", p:25}]},
  {cat:"Pa' tomar", items:[
    {id:"ref", n:"Refresco", p:30},
    {id:"agua", n:"Agua de temporada", d:"½ litro", p:28},
    {id:"cafe", n:"Café", p:20}]}
];
const RADIO_KM = 3;                       // alcance de entrega (km) — ajustar al real
const COLONIAS = [                        // puntos del radar: {n:"Colonia", a:ángulo 0-360, d:distancia 0-1}
];
/* ============================================ */
