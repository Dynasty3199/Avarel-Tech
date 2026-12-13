import {useEffect,useState} from 'react'
import {Routes,Route,NavLink,Link,useLocation} from 'react-router-dom'
import {Home,About,Services,Industries,Projects,Insights,Post,Contact,Privacy,NotFound} from './pages.jsx'

const THEMES=[['light','Light'],['dark','Dark'],['navy','Brand navy']]
const NAV=[['/','Home'],['/about','About'],['/services','Services'],['/industries','Industries'],['/projects','Projects'],['/insights','Insights'],['/contact','Contact']]
const env=import.meta.env
function useTheme(){
  const [t,setT]=useState(()=>{let v=null;try{v=localStorage.getItem('theme')}catch{}return v||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})
  useEffect(()=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}},[t])
  return [t,setT]
}
export default function App(){
  const [theme,setTheme]=useTheme(),[open,setOpen]=useState(false),loc=useLocation()
  useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[loc.pathname])
  const wa=env.VITE_WHATSAPP_NUMBER
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap bar">
      <Link to="/" className="brand" aria-label="Avarel Tech home"><span className="logo"><img src="/logo.png" alt="Avarel Tech logo" width="40" height="34"/></span>AVAREL TECH</Link>
      <nav className={open?'open':''} aria-label="Main">{NAV.map(([p,l])=><NavLink key={p} to={p} end={p==='/'}>{l}</NavLink>)}</nav>
      <div className="tools">
        <div className="themes" role="group" aria-label="Colour theme">{THEMES.map(([k,l])=><button key={k} className={'sw sw-'+k} aria-pressed={theme===k} aria-label={l+' theme'} title={l} onClick={()=>setTheme(k)}/>)}</div>
        <button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
      </div>
    </div></header>
    <main id="main"><Routes>
      <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/>
      <Route path="/industries" element={<Industries/>}/><Route path="/projects" element={<Projects/>}/><Route path="/insights" element={<Insights/>}/>
      <Route path="/insights/:slug" element={<Post/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/>
    </Routes></main>
    {wa&&<a className="wa" href={`https://wa.me/${wa.replace(/\D/g,'')}?text=${encodeURIComponent('Hello Avarel Tech, I would like to discuss a project.')}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with Avarel Tech on WhatsApp" title="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>}
    <footer><div className="wrap">
      <div className="grid">
        <div><h3>Avarel Tech</h3><p>Engineering Intelligent Business Solutions.</p><p><a href={`mailto:${env.VITE_CONTACT_EMAIL}`}>{env.VITE_CONTACT_EMAIL}</a><a href={`tel:${(env.VITE_PHONE||'').replace(/\s/g,'')}`}>{env.VITE_PHONE}</a></p></div>
        <div><h3>Company</h3><Link to="/about">About</Link><Link to="/services">Services</Link><Link to="/industries">Industries</Link></div>
        <div><h3>Work</h3><Link to="/projects">Projects</Link><Link to="/insights">Insights</Link><Link to="/contact">Discuss your project</Link><Link to="/privacy">Privacy policy</Link></div>
      </div>
      <p className="fine">Avarel Tech provides software engineering services. It is not a licensed financial institution or payment provider.</p>
      <p className="fine">© {new Date().getFullYear()} Avarel Tech. All rights reserved.</p>
    </div></footer>
  </>
}
