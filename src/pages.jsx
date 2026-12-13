import {useEffect,useRef,useState} from 'react'
import {Link,useLocation,useParams,useSearchParams} from 'react-router-dom'
import {seoFor,urlFor} from './seo.js'
import {SV,IN,AP,WHY,TOPICS} from './data.js'
import {POSTS} from './posts.js'
import {PROJECTS} from './projects.js'
const env=import.meta.env,EMAIL=env.VITE_CONTACT_EMAIL,PH=env.VITE_PHONE,WA=env.VITE_WHATSAPP_NUMBER
const rich=t=>t.split(/\*\*(.+?)\*\*/g).map((x,i)=>i%2?<b key={i}>{x}</b>:x)

const SITE='Avarel Tech'
function Meta({title,desc,noindex}){
  const {pathname}=useLocation(),s=seoFor(pathname)
  const t=s?s.title:title?`${title} | ${SITE}`:`${SITE} | Engineering Intelligent Business Solutions`,d=s?s.desc:desc
  useEffect(()=>{
    const url=urlFor(pathname),set=(q,a,v)=>{const e=document.querySelector(q);if(e&&v)e.setAttribute(a,v)}
    document.title=t
    set('meta[name=description]','content',d);set('link[rel=canonical]','href',url)
    set('meta[property="og:title"]','content',t);set('meta[property="og:description"]','content',d);set('meta[property="og:url"]','content',url)
    set('meta[name="twitter:title"]','content',t);set('meta[name="twitter:description"]','content',d)
    let r=document.querySelector('meta[name=robots]')
    if(noindex){if(!r){r=document.createElement('meta');r.name='robots';document.head.appendChild(r)}r.content='noindex'}else if(r)r.remove()
  },[t,d,noindex,pathname]);return null
}
const Facet=({i=0})=><svg className="facet" viewBox="0 0 48 48" aria-hidden="true" style={{transform:`rotate(${i*60}deg)`}}><polygon points="4,44 22,6 28,6 14,44" fill="var(--acc)"/><polygon points="26,6 44,44 32,44 22,24" fill="var(--sl)"/><polygon points="16,44 44,44 30,34" fill="var(--acc)"/></svg>
const Head=({h,p})=><div className="head"><h2>{h}</h2>{p&&<p className="lead">{p}</p>}</div>
const Cta=()=><section className="band"><div className="wrap cta"><div><h2>Tell us what you want to improve.</h2><p className="lead">Describe the problem. We reply with questions, options and a next step.</p></div><Link className="btn p" to="/contact">Discuss Your Project</Link></div></section>

function Map(){return <svg className="map" viewBox="0 0 400 360" role="img" aria-label="Business systems connected through one platform">
  <path className="ln" d="M200 180 L70 70 M200 180 L330 70 M200 180 L70 290 M200 180 L330 290"/>
  <circle className="pulse" r="6" style={{offsetPath:"path('M70 70 L200 180 L330 290')"}}/>
  <circle cx="200" cy="180" r="40" fill="var(--acc)"/><text x="200" y="185" textAnchor="middle" fill="var(--onacc)">Platform</text>
  {[[70,70,'Data'],[330,70,'Web'],[70,290,'Finance'],[330,290,'Operations']].map(([x,y,t])=><g key={t}><circle cx={x} cy={y} r="36" className="nd"/><text x={x} y={y+5} textAnchor="middle">{t}</text></g>)}</svg>}

export function Home(){return <>
  <Meta desc="Avarel Tech designs and develops custom software, business intelligence, automation and digital platforms for businesses in Kenya and beyond."/>
  <section className="hero"><svg className="shards" viewBox="0 0 48 48" aria-hidden="true"><polygon points="4,44 22,6 28,6 14,44" fill="var(--acc)"/><polygon points="26,6 44,44 32,44 22,24" fill="var(--sl)"/></svg>
    <div className="wrap herogrid"><div className="in">
      <h1>Engineering Technology for a Smarter Business Future.</h1>
      <p className="lead">We design and develop intelligent software, digital platforms and integrated business systems that help organisations operate better, make informed decisions and grow.</p>
      <div className="row"><Link className="btn p" to="/contact">Discuss Your Project</Link><Link className="btn s" to="/services">Explore Our Solutions</Link></div></div>
      <div className="vis"><Map/></div></div></section>
  <section><div className="wrap"><Head h="Six service divisions" p="One engineering team, from a first automation to a connected platform."/>
    <div className="grid">{SV.map((s,i)=><Link key={s.id} to="/services" className="card hov"><Facet i={i}/><h3>{s.t}</h3><p>{s.solution.split('. ')[0].replace(/\.$/,'')}.</p></Link>)}</div></div></section>
  <section className="band"><div className="wrap"><Head h="Our approach"/><ol className="steps">{AP.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>
  <section><div className="wrap"><Head h="Why Avarel Tech"/><div className="grid">{WHY.map(([t,d])=><div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
  <section className="band"><div className="wrap"><Head h="Industries we serve"/><ul className="tags">{IN.map(([t])=><li key={t}>{t}</li>)}</ul><Link to="/industries">See how we help each industry</Link></div></section>
  <section><div className="wrap"><Head h="Selected projects" p="Ongoing and completed work."/><Link className="btn s" to="/projects">View demonstration projects</Link></div></section>
  <Cta/></>}

export function About(){return <><Meta title="About" desc="Who Avarel Tech is, the problems it solves and its engineering approach."/>
  <section><div className="wrap"><Head h="About Avarel Tech" p="Avarel Tech designs, develops and integrates software systems that help businesses improve operations, make better decisions, automate processes and scale."/>
  <div className="grid">{[['The problems we solve','Disconnected tools, manual processes, slow reporting and software that does not fit the business.'],['Engineering philosophy','Understand the problem first, keep designs simple, test thoroughly and document what we build.'],['Approach to innovation','We adopt new technology when it solves a real problem, not for novelty.'],['Reliability and quality','Secure by default, validated inputs, monitored releases and a clear handover.'],['Long-term vision','Start with businesses in Kenya and grow into an international engineering partner.']].map(([t,d])=><div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
  <p className="note">Company history, team size and offices will be added once confirmed.</p></div></section><Cta/></>}

export function Services(){return <><Meta title="Services" desc="Custom software, business intelligence, automation, e-commerce, fintech systems and technology consulting."/>
  <section><div className="wrap"><Head h="Services" p="Six divisions covering software, data, automation, platforms, finance systems and consulting."/>
  {SV.map((s,i)=><article className="svc" key={s.id} id={s.id}><div><Facet i={i}/><h3>{s.t}</h3><ul className="tags">{s.tags.map(t=><li key={t}>{t}</li>)}</ul><p className="mut">Relevant industries: {s.ind}</p><Link className="btn p" to={`/contact?service=${s.id}`}>Request a consultation</Link></div>
  <dl><dt>The business problem</dt><dd>{s.problem}</dd><dt>The solution</dt><dd>{s.solution}</dd><dt>How it works</dt><dd>{s.how}</dd><dt>Expected business value</dt><dd>{s.value}</dd></dl></article>)}</div></section></>}

export function Industries(){return <><Meta title="Industries" desc="How Avarel Tech solves practical problems across industries."/>
  <section><div className="wrap"><Head h="Industries" p="Practical technology for the way each sector works."/><div className="grid">{IN.map(([t,d])=><div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></div></section><Cta/></>}

const Proj=p=><article className="card" key={p.slug}><span className={'demo status '+p.status.toLowerCase()}>{p.status}</span><h3>{p.title}</h3><p><b>Category:</b> {p.category}</p><p><b>Problem:</b> {p.problem}</p><p><b>Solution:</b> {p.solution}</p><p><b>Technology:</b> {p.tech.join(', ')}</p><p><b>Results:</b> {p.results}</p>{p.link&&<p><a href={p.link} target="_blank" rel="noopener noreferrer">Visit {p.link.replace('https://','')}</a></p>}</article>
export function Projects(){const on=PROJECTS.filter(p=>p.status==='Ongoing'),done=PROJECTS.filter(p=>p.status==='Completed')
  return <><Meta title="Projects" desc="Ongoing and completed Avarel Tech projects: e-commerce, quantitative software and portfolio websites."/>
  <section><div className="wrap"><Head h="Projects" p="Ongoing and completed work. Results are shown only where verified."/>
  <h3>Ongoing</h3><div className="grid sp">{on.map(Proj)}</div>
  <h3>Completed</h3><div className="grid sp">{done.map(Proj)}</div>
  <h3>Concept examples</h3><div className="grid sp">
  {[['Sales reporting dashboard','Business intelligence','Sales data sits in several files and reports are rebuilt by hand each month.','A single dashboard with scheduled management reports.','Web front end, API, relational database'],['Order and delivery tracker','Logistics','Dispatchers lack a live view of orders and deliveries.','A tracking portal with status updates and alerts.','Web application, API, notifications']].map(p=><article className="card" key={p[0]}><span className="demo">Demonstration concept</span><h3>{p[0]}</h3><p><b>Category:</b> {p[1]}</p><p><b>Problem:</b> {p[2]}</p><p><b>Solution:</b> {p[3]}</p><p><b>Technology:</b> {p[4]}</p><p><b>Results:</b> None claimed.</p></article>)}</div></div></section><Cta/></>}

export function Insights(){return <><Meta title="Insights" desc="Technology insights on software, automation, fintech and data."/>
  <section><div className="wrap"><Head h="Insights" p="Practical technology writing for business leaders."/><ul className="tags">{TOPICS.map(t=><li key={t}>{t}</li>)}</ul>
  <div className="grid">{POSTS.map(p=><Link key={p.slug} to={`/insights/${p.slug}`} className="card hov"><span className="demo">{p.category}</span><h3>{p.title}</h3><p>{p.desc}</p><p className="mut small">{p.date} by {p.author}</p></Link>)}</div></div></section></>}

export function Post(){const {slug}=useParams(),p=POSTS.find(x=>x.slug===slug)
  if(!p)return <NotFound/>
  const ld={'@context':'https://schema.org','@type':'BlogPosting',headline:p.title,description:p.desc,datePublished:p.date,author:{'@type':'Organization',name:p.author},publisher:{'@type':'Organization',name:'Avarel Tech'}}
  return <><Meta title={p.title} desc={p.desc}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
  <section><div className="wrap post"><Link to="/insights">All insights</Link><h1>{p.title}</h1><p className="mut small">{p.category}, {p.date}, {p.author}</p>
  {p.body.map((t,i)=><p key={i}>{rich(t)}</p>)}<Link className="btn p" to="/contact">Discuss Your Project</Link></div></section></>}

const END=import.meta.env.VITE_ENQUIRY_ENDPOINT
export function Contact(){
  const [sp]=useSearchParams(),t0=useRef(Date.now()),[er,setEr]=useState({}),[st,setSt]=useState(null)
  const pre=SV.find(s=>s.id===sp.get('service'))?.t||''
  async function submit(e){
    e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(d.website)return
    const x={}
    if((d.name||'').trim().length<2)x.name='Enter your full name.'
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email||''))x.email='Enter a valid email address.'
    if(d.phone&&!/^[+0-9\s()-]{7,20}$/.test(d.phone))x.phone='Enter a valid phone number.'
    if(!d.service)x.service='Choose a service.'
    if((d.message||'').trim().length<20)x.message='Describe your project in at least 20 characters.'
    if(!d.consent)x.consent='Accept the privacy policy to continue.'
    setEr(x);if(Object.keys(x).length)return setSt({bad:1,m:'Fix the highlighted fields and send again.'})
    if(Date.now()-t0.current<3000)return setSt({bad:1,m:'Please review your message and send again.'})
    if(!END)return setSt({bad:1,m:'Not sent. The enquiry endpoint is not configured yet.'})
    try{const r=await fetch(END,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0;setSt({m:'Enquiry sent. We will reply using your preferred contact method.'});e.target.reset()}
    catch{setSt({bad:1,m:'Your enquiry could not be sent. Try again or contact us directly.'})}
  }
  const F=({n,l,type='text',ac})=><div className="f"><label htmlFor={n}>{l}</label><input id={n} name={n} type={type} autoComplete={ac}/><div className="err">{er[n]}</div></div>
  return <><Meta title="Contact" desc="Send a project enquiry to Avarel Tech."/><section><div className="wrap"><Head h="Discuss your project" p="Tell us about the problem. We reply with questions or a next step."/>
  <ul className="cinfo">
    <li><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
    <li><span>Phone</span><a href={`tel:${(PH||'').replace(/\s/g,'')}`}>{PH}</a></li>
    {WA&&<li><span>WhatsApp</span><a href={`https://wa.me/${WA.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>}
  </ul>
  <form onSubmit={submit} noValidate><div className="hp" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <F n="name" l="Full name" ac="name"/><F n="organisation" l="Business or organisation" ac="organization"/><F n="email" l="Email" type="email" ac="email"/><F n="phone" l="Phone number" type="tel" ac="tel"/>
    <div className="f"><label htmlFor="service">Service required</label><select id="service" name="service" defaultValue={pre}><option value="">Select a service</option>{SV.map(s=><option key={s.id}>{s.t}</option>)}</select><div className="err">{er.service}</div></div>
    <div className="f"><label htmlFor="budget">Estimated budget</label><select id="budget" name="budget"><option>Not sure yet</option><option>Under KES 100,000</option><option>KES 100,000 to 500,000</option><option>KES 500,000 to 2,000,000</option><option>Over KES 2,000,000</option></select></div>
    <div className="f w"><label htmlFor="message">Project description</label><textarea id="message" name="message"/><div className="err">{er.message}</div></div>
    <div className="f w"><label htmlFor="method">Preferred contact method</label><select id="method" name="method"><option>Email</option><option>Phone</option><option>WhatsApp</option></select></div>
    <div className="f w"><label className="chk"><input type="checkbox" name="consent"/> <span>I agree to the <a href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a> and to being contacted about my enquiry.</span></label><div className="err">{er.consent}</div></div>
    <div className="f w"><button className="btn p" type="submit">Send enquiry</button></div>
    {st&&<div className={'msg '+(st.bad?'bad':'ok')} role="status" aria-live="polite">{st.m}</div>}</form></div></section></>}

export const NotFound=()=><section><div className="wrap"><Meta title="Page not found" noindex/><Head h="Page not found" p="That page does not exist."/><Link className="btn p" to="/">Go to the homepage</Link></div></section>

const PRIV=[["Who we are", "Avarel Tech provides software engineering services. You can contact us at avareltech@gmail.com."], ["What we collect", "Only what you enter in the project enquiry form: your name, organisation, email, phone number, the service you need, budget range, project description and preferred contact method. This site does not use advertising trackers. Your chosen colour theme is saved in your own browser."], ["Why we collect it", "To respond to your enquiry and discuss your project."], ["How it is handled", "Your enquiry is sent to us by email through an email delivery provider, and the site is served by a hosting provider. We do not sell your information."], ["How long we keep it", "For as long as needed to respond to you and keep business records, then we delete it."], ["Your rights", "Under applicable data protection law, including Kenya’s Data Protection Act, 2019, you can ask to see, correct or delete your information by emailing us."]]
export const Privacy=()=><><Meta title="Privacy policy" desc="How Avarel Tech handles information you send through the website."/><section><div className="wrap post"><h1>Privacy policy</h1>{PRIV.map(([h,t])=><div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></section></>
