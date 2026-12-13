import {POSTS} from './posts.js'
// Single source of truth for page titles, descriptions, canonical URLs and the sitemap.
export const SITE_URL='https://avarel.dirkw.co.ke'
export const UPDATED='2026-12-13' // change when page content changes
const P=(path,title,desc,lastmod)=>({path,title,desc,lastmod:lastmod||UPDATED})
export const PAGES=[
P('/','Custom Software & Business Automation in Kenya | Avarel Tech','Avarel Tech builds custom software, business intelligence, automation and digital platforms for businesses in Kenya and beyond.'),
P('/about','About Avarel Tech | Software Engineering Company in Kenya','Who Avarel Tech is, the business problems it solves and its engineering approach to custom software.'),
P('/services','Software Development & Automation Services | Avarel Tech','Custom software, business intelligence, automation, e-commerce, fintech systems and technology consulting for Kenyan businesses.'),
P('/industries','Industries We Serve | Avarel Tech','How Avarel Tech solves practical software, data and automation problems across industries.'),
P('/projects','Projects & Case Studies | Avarel Tech','Ongoing and completed Avarel Tech projects: e-commerce, quantitative software and portfolio websites.'),
P('/insights','Insights on Software, Automation & Fintech | Avarel Tech','Practical articles on software, automation, financial technology and data from the Avarel Tech team.'),
P('/contact','Contact Avarel Tech | Start a Software Project','Send a project enquiry to Avarel Tech and get a reply with questions, options and a next step.'),
P('/privacy','Privacy Policy | Avarel Tech','How Avarel Tech handles information you send through the website.'),
...POSTS.map(p=>P('/insights/'+p.slug,p.title+' | Avarel Tech',p.desc,p.date))
]
export const seoFor=path=>PAGES.find(x=>x.path===path)
export const urlFor=path=>SITE_URL+(path==='/'?'/':path)
