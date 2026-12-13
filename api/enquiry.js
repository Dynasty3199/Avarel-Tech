// Vercel serverless function: POST /api/enquiry
// Sends (1) a notification to the Avarel Tech team and (2) a confirmation to the enquirer.
const hits=new Map() // best-effort rate limit per instance; use a shared store for strict limits
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const one=s=>String(s??'').replace(/[\r\n]+/g,' ').trim()
const SERVICES=['Custom Software Engineering','Business Intelligence and Data Analytics','Business Process Automation','Digital Platforms and E-commerce','Financial Technology and Systems','Technology Consulting and Integration']
const NAVY='#1a3759',MUTED='#55617a',LINE='#dce2ec',SOFT='#f4f6fa'

const row=(k,v)=>`<tr><td style="padding:10px 12px;background:${SOFT};border:1px solid ${LINE};font-size:13px;color:${MUTED};width:38%;vertical-align:top">${k}</td><td style="padding:10px 12px;border:1px solid ${LINE};font-size:14px;color:#0f1b2e">${esc(v)||'Not provided'}</td></tr>`
const table=rows=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:18px 0">${rows.map(r=>row(...r)).join('')}</table>`

function shell({logo,heading,body,company}){
  const img=logo?`<td style="padding-right:14px;vertical-align:middle"><img src="${esc(logo)}" alt="Avarel Tech" height="48" style="display:block;height:48px;width:auto;border:0"></td>`:''
  return `<!doctype html><html><body style="margin:0;background:#eef1f6;font-family:Arial,Helvetica,sans-serif;color:#0f1b2e">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f6;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid ${LINE}">
<tr><td style="padding:20px 28px;border-bottom:4px solid ${NAVY}"><table role="presentation" cellpadding="0" cellspacing="0"><tr>${img}
<td style="vertical-align:middle"><div style="font-size:20px;font-weight:bold;letter-spacing:1px;color:${NAVY}">AVAREL TECH</div><div style="font-size:12px;color:${MUTED}">Engineering Intelligent Business Solutions</div></td></tr></table></td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 14px;font-size:22px;color:${NAVY}">${esc(heading)}</h1>${body}</td></tr>
<tr><td style="padding:20px 28px;background:${SOFT};border-top:1px solid ${LINE};font-size:12px;line-height:1.7;color:${MUTED}">
<b style="color:${NAVY}">Avarel Tech</b><br>${esc(company.email)} | ${esc(company.phone)}<br>
Avarel Tech provides software engineering services. It is not a licensed financial institution or payment provider.<br>
&copy; ${new Date().getFullYear()} Avarel Tech. All rights reserved.</td></tr>
</table></td></tr></table></body></html>`
}

async function send(key,payload){
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify(payload)})
  return r.ok
}

export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'})
  const ip=(req.headers['x-forwarded-for']||'').split(',')[0]||'x',now=Date.now()
  const recent=(hits.get(ip)||[]).filter(t=>now-t<600000)
  if(recent.length>=5)return res.status(429).json({error:'Too many requests'})
  hits.set(ip,[...recent,now])
  let d;try{d=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{})}catch{return res.status(400).json({error:'Invalid input'})}
  if(d.website)return res.status(200).json({ok:true}) // honeypot
  const L=(k,n)=>one(d[k]).slice(0,n)
  const f={name:L('name',100),organisation:L('organisation',150),email:L('email',150),phone:L('phone',30),service:L('service',80),budget:L('budget',60),method:L('method',20),message:String(d.message??'').trim().slice(0,3000)}
  if(f.name.length<2||/[@/:]|http|www\./i.test(f.name)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)||f.message.length<20||!SERVICES.includes(f.service)||!d.consent)
    return res.status(400).json({error:'Invalid input'})
  const key=process.env.RESEND_API_KEY,to=process.env.ENQUIRY_TO
  if(!key||!to)return res.status(500).json({error:'Server not configured'})
  const from=process.env.ENQUIRY_FROM||'Avarel Tech <onboarding@resend.dev>'
  const site=process.env.SITE_URL||'https://avarel.dirkw.co.ke'
  const logo=site?site.replace(/\/$/,'')+'/logo.png':''
  const company={email:to,phone:process.env.VITE_PHONE||'+254 757 988709'}
  const details=[['Name',f.name],['Organisation',f.organisation],['Email',f.email],['Phone',f.phone],['Service required',f.service],['Estimated budget',f.budget],['Preferred contact',f.method]]
  const msgBox=`<p style="margin:18px 0 6px;font-size:13px;color:${MUTED}">Project description</p><div style="padding:14px 16px;border-left:4px solid ${NAVY};background:${SOFT};font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(f.message)}</div>`

  // 1) Notification to the Avarel Tech team (must succeed)
  const teamHtml=shell({logo,company,heading:'New project enquiry',body:
    `<p style="margin:0;font-size:14px;line-height:1.6">A new enquiry was submitted through the Avarel Tech website.</p>${table(details)}${msgBox}
     <p style="margin:24px 0 0"><a href="mailto:${esc(f.email)}" style="display:inline-block;background:${NAVY};color:#ffffff;text-decoration:none;padding:12px 22px;font-size:14px;font-weight:bold">Reply to ${esc(f.name)}</a></p>`})
  const teamText=`New project enquiry\n\n${details.map(([k,v])=>`${k}: ${v||'Not provided'}`).join('\n')}\n\nProject description:\n${f.message}`
  const ok=await send(key,{from,to:[to],reply_to:f.email,subject:`New enquiry: ${f.service} from ${f.name}`,html:teamHtml,text:teamText})
  if(!ok)return res.status(502).json({error:'Delivery failed'})

  // 2) Confirmation to the enquirer (best effort; the sender address must be a verified domain to reach other people)
  // The free-text message is deliberately not echoed back, to stop the form being used to send arbitrary email.
  const userHtml=shell({logo,company,heading:'We have received your enquiry',body:
    `<p style="margin:0 0 12px;font-size:14px;line-height:1.6">Dear ${esc(f.name)},</p>
     <p style="margin:0 0 12px;font-size:14px;line-height:1.6">Thank you for contacting Avarel Tech. We have received your enquiry about <b>${esc(f.service)}</b>. Our team will review it and reply using your preferred contact method (${esc(f.method)||'email'}).</p>
     <p style="margin:0;font-size:14px;line-height:1.6;color:${MUTED}">A summary of your enquiry:</p>${table([['Service required',f.service],['Organisation',f.organisation],['Estimated budget',f.budget],['Preferred contact',f.method]])}
     <p style="margin:0 0 6px;font-size:14px;line-height:1.6">If you need to add anything, reply to this email or contact us directly:</p>
     <p style="margin:0;font-size:14px;line-height:1.8">Email: <a href="mailto:${esc(to)}" style="color:${NAVY}">${esc(to)}</a><br>Phone: ${esc(company.phone)}</p>
     <p style="margin:24px 0 0;font-size:14px">Kind regards,<br><b style="color:${NAVY}">The Avarel Tech Team</b></p>`})
  const userText=`Dear ${f.name},\n\nThank you for contacting Avarel Tech. We have received your enquiry about ${f.service} and will reply using your preferred contact method.\n\nEmail: ${to}\nPhone: ${company.phone}\n\nKind regards,\nThe Avarel Tech Team`
  try{await send(key,{from,to:[f.email],reply_to:to,subject:'We have received your enquiry | Avarel Tech',html:userHtml,text:userText})}catch{}
  return res.status(200).json({ok:true})
}
