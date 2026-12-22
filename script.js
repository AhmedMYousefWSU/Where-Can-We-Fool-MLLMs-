// Remove ChatGPT referral tracking without changing other URL parameters or the fragment.
const currentUrl = new URL(window.location.href);
if (currentUrl.searchParams.get("utm_source") === "chatgpt") {
  currentUrl.searchParams.delete("utm_source");
  window.history.replaceState(window.history.state, "", currentUrl.pathname + currentUrl.search + currentUrl.hash);
}
const results = [
 ["AttackVLM (B/16)",4,1,3],["AttackVLM (B/32)",3,2,1],["AttackVLM (LAION)",2,1,0],
 ["AttackVLM (ADV-Query)",3,2,0],["AdvDiffVLM",2,1,0],["SSA-CWA",6,4,7],["AnyAttack",5,31,8],
 ["M-Attack",96,81,9],["FOA-Attack",92,84,20],["VISTA-Proxy (ours)",93,81,64],["VISTA-Victim (ours)",97,85,70]
];
const methods = [results[7],results[8],results[9],results[10]];
const colors = ["#a6b8b5","#708f8a","#31938a","#173b3a"];
const models = ["GPT-5.5","Gemini 3.5 Flash","Claude Sonnet 4.6"];
const W=940,H=330,L=65,T=28,B=270,group=280,bw=45;
let svg = '<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
for(let v=0;v<=100;v+=25){let y=B-v*(B-T)/100;svg+='<line x1="'+L+'" y1="'+y+'" x2="925" y2="'+y+'" stroke="#dce7e4"/><text x="52" y="'+(y+4)+'" text-anchor="end" font-size="13" fill="#657672">'+v+'%</text>'}
models.forEach((model,i)=>{let x=L+25+i*group;methods.forEach((m,j)=>{let val=m[i+1],h=val*(B-T)/100,xx=x+j*(bw+6);svg+='<rect x="'+xx+'" y="'+(B-h)+'" width="'+bw+'" height="'+h+'" rx="2" fill="'+colors[j]+'"><title>'+m[0]+': '+val+'%</title></rect><text x="'+(xx+bw/2)+'" y="'+(B-h-7)+'" text-anchor="middle" font-size="14" font-weight="650" fill="#173b3a">'+val+'</text>'});svg+='<text x="'+(x+99)+'" y="298" text-anchor="middle" font-size="15" font-weight="650" fill="#243635">'+model+'</text>'});
document.getElementById("chart").innerHTML=svg+"</svg>";
document.getElementById("legend").innerHTML=methods.map((m,i)=>'<span class="legend-item"><span class="swatch" style="background:'+colors[i]+'"></span>'+m[0]+'</span>').join("");
document.getElementById("asr-table").innerHTML=results.map(row=>'<tr'+(row[0].startsWith("VISTA")?' class="ours"':'')+'><td>'+row[0]+'</td>'+row.slice(1).map(v=>'<td>'+v.toFixed(1)+'</td>').join("")+'</tr>').join("");
document.querySelectorAll("[data-view]").forEach(btn=>btn.addEventListener("click",()=>{const view=btn.dataset.view;document.querySelectorAll("[data-view]").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));document.getElementById("chart-view").hidden=view!=="chart";document.getElementById("table-view").hidden=view!=="table";}));
const dialog=document.getElementById("lightbox"),expanded=document.getElementById("expanded-image");
document.querySelectorAll("[data-lightbox]").forEach(b=>b.addEventListener("click",()=>{expanded.src=b.dataset.lightbox;expanded.alt=b.querySelector("img").alt;document.getElementById("expanded-caption").textContent=b.dataset.caption;dialog.showModal();}));
document.getElementById("close-lightbox").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.getElementById("copy-cite").addEventListener("click",async()=>{const text=document.getElementById("bibtex").textContent;try{await navigator.clipboard.writeText(text);document.getElementById("copy-status").textContent="Copied to clipboard.";}catch{const range=document.createRange();range.selectNodeContents(document.getElementById("bibtex"));window.getSelection().removeAllRanges();window.getSelection().addRange(range);document.getElementById("copy-status").textContent="BibTeX selected. Press Ctrl+C or Cmd+C to copy."}});
if("IntersectionObserver" in window){const links=[...document.querySelectorAll("nav a")];const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(l=>l.classList.toggle("active",l.hash==="#"+e.target.id))}}},{rootMargin:"-15% 0px -70% 0px"});links.forEach(l=>{const target=document.querySelector(l.hash);if(target)observer.observe(target)})}
