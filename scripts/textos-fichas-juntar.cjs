const fs=require("fs");const [,,tanda]=process.argv;const repo=__dirname+"/..";
const pf=repo+"/apps/web/src/datos/textos-propios.json";
const raw=fs.readFileSync(pf,"utf8");const p=JSON.parse(raw);
const o=JSON.parse(fs.readFileSync(repo+"/apps/web/src/datos/oficiales.json","utf8"));
const slugs=new Set(o.map(c=>c.slug));const t=JSON.parse(fs.readFileSync(tanda,"utf8"));
let err=0,nuevos=0;const vistos=new Set(Object.values(p).flat());
for(const [s,v] of Object.entries(t)){
 if(!slugs.has(s)){console.log("NO EXISTE",s);err++;continue}
 if(!Array.isArray(v)||!v.length){console.log("VACIO",s);err++;continue}
 for(const f of v){if(vistos.has(f)){console.log("REPETIDO",s,f);err++}vistos.add(f);if(/antiguo|\"|<|>/i.test(f)){console.log("PALABRA",s);err++}}
 if(!p[s])nuevos++;p[s]=v;
}
if(err){console.log("errores",err);process.exit(1)}
fs.writeFileSync(pf,JSON.stringify(p,null,2)+(raw.endsWith("\n")?"\n":""));
JSON.parse(fs.readFileSync(pf,"utf8"));
const am=o.filter(c=>c.tienda=="amazon");console.log("nuevos",nuevos,"total propios",Object.keys(p).length,"amazon sin texto",am.filter(c=>!p[c.slug]).length);
