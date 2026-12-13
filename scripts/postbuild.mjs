// Runs after `vite build`: writes a page file per route with its own title, description,
// canonical and share tags, plus sitemap.xml and robots.txt. Add pages in src/seo.js.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {PAGES,SITE_URL,urlFor} from '../src/seo.js'
const dist='dist',tpl=readFileSync(join(dist,'index.html'),'utf8')
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')
const sw=(h,re,fn)=>{if(!re.test(h))throw new Error('Tag missing in index.html: '+re);return h.replace(re,fn)}
const attr=(name,val)=>[new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*"`),(m,a)=>a+esc(val)+'"']
for(const p of PAGES){
  let h=tpl
  h=sw(h,/<title>.*?<\/title>/,()=>`<title>${esc(p.title)}</title>`)
  for(const [n,v] of [['description',p.desc],['og:title',p.title],['og:description',p.desc],['og:url',urlFor(p.path)],['twitter:title',p.title],['twitter:description',p.desc]])h=sw(h,...attr(n,v))
  h=sw(h,/(<link rel="canonical" href=")[^"]*"/,(m,a)=>a+urlFor(p.path)+'"')
  const out=p.path==='/'?join(dist,'index.html'):join(dist,p.path.slice(1)+'.html')
  mkdirSync(dirname(out),{recursive:true});writeFileSync(out,h)
}
const urls=PAGES.map(p=>`<url><loc>${urlFor(p.path)}</loc><lastmod>${p.lastmod}</lastmod></url>`).join('')
writeFileSync(join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
writeFileSync(join(dist,'robots.txt'),`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`postbuild: ${PAGES.length} pages, sitemap and robots written`)
