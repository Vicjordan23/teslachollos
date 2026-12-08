const [,,tienda,desde,n]=process.argv;
const o=require("../apps/web/src/datos/oficiales.json");const p=require("../apps/web/src/datos/textos-propios.json");
const ord=["carga","alfombrillas","asientos","volante","pantalla","interior","organizacion","exterior","electronica","soportes","iluminacion","otros"];
const sin=o.filter(c=>c.tienda==tienda&&!p[c.slug]).sort((a,b)=>(ord.indexOf(a.categoria)-ord.indexOf(b.categoria))||a.slug.localeCompare(b.slug));
console.log("pendientes",sin.length);
for(const c of sin.slice(+desde,+desde+ +n)){const d=c.descripcion.trim();const plantilla=/de \w+ para tu Tesla\.$/.test(d)||d.length<60;console.log(`${c.slug}|${c.categoria}|${c.titulo}|${c.modelos}${plantilla?"":"|"+d.slice(0,200)}`)}
