// UK Food Researcher - Cloudflare Worker (free-tier compatible starter)
// Deploy this as a Worker, then paste its HTTPS workers.dev URL into the app.
// It fetches Google News RSS search results. These are public news signals,
// not TikTok/Instagram trend metrics or proof of viral popularity.
const QUERIES = [
  'UK food trends recipes',
  'UK viral food recipes',
  'Britain popular food dishes'
];
function xmlText(s){return (s||"").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim()}
function tag(block,name){const m=block.match(new RegExp(`<${name}[^>]*>([\s\S]*?)<\/${name}>`,`i`));return m?xmlText(m[1]):""}
function itemsFrom(xml){return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(m=>{const b=m[1];const rawLink=(b.match(/<link[^>]*>([\s\S]*?)<\/link>/i)||[])[1]||"";return {title:tag(b,"title"),url:xmlText(rawLink),published:tag(b,"pubDate"),source:tag(b,"source"),summary:tag(b,"description")}})}
export default {async fetch(request){const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8"};if(request.method==="OPTIONS")return new Response(null,{headers});if(request.method!=="POST")return new Response(JSON.stringify({error:"Use POST"}),{status:405,headers});try{const body=await request.json();const userQuery=String(body.query||"UK food trends").slice(0,120);const queries=[`${userQuery} UK`,...QUERIES.slice(0,2)];const feeds=await Promise.all(queries.map(async q=>{const url="https://news.google.com/rss/search?q="+encodeURIComponent(q)+"&hl=en-GB&gl=GB&ceid=GB:en";const r=await fetch(url,{headers:{"User-Agent":"Mozilla/5.0 UKFoodResearcher/1.0"}});if(!r.ok)return "";return await r.text()}));const all=feeds.flatMap(itemsFrom);const seen=new Set();const results=all.filter(x=>x.title&&x.url&&!seen.has(x.title.toLowerCase())&&seen.add(x.title.toLowerCase())).slice(0,4);return new Response(JSON.stringify({query:userQuery,results,notice:"Google News public coverage signals only; not verified social-platform trend metrics."}),{headers})}catch(e){return new Response(JSON.stringify({error:"Research failed",detail:String(e)}),{status:500,headers})}}};
