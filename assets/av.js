/* Shared behaviour on every page: used prices behind a free email sign-in, share, filters, analytics events. */
(function(){
var URL_="https://fivwyoqmgbfggdkmiubt.supabase.co",KEY="sb_publishable_a20h9KQLKMk7SWHE6TaZPw_7QyjBd9H",TOKEN="sb-fivwyoqmgbfggdkmiubt-auth-token";
var $=function(i){return document.getElementById(i)},client=null,cache={};
function ev(n,p){if(window.gtag)gtag("event",n,p||{})}
function signedIn(){try{return !!localStorage.getItem(TOKEN)}catch(e){return false}}
function sb(){if(window.avClient)return Promise.resolve(window.avClient);if(client)return client;client=new Promise(function(ok,no){function go(){window.avClient=window.avClient||supabase.createClient(URL_,KEY);ok(window.avClient)}if(window.supabase)return go();var s=document.createElement("script");s.src="/assets/supabase-2.119.2.js";s.onload=go;s.onerror=function(){client=null;no(new Error("load"))};document.head.appendChild(s)});return client}
window.avSb=sb;
function show(el,row){el.disabled=true;if(row&&row.price){el.classList.add("got");el.textContent="$"+Number(row.price).toLocaleString("en-US");el.title="From "+row.sales+" recent sales"}else{el.classList.add("none");el.textContent="Not enough recent sales yet"}}
/* Opens every used price on the page for a signed-in reader. Prices are never in the page source. */
function used(){if(!signedIn())return;var els=[].slice.call(document.querySelectorAll("[data-used]:not(.got):not(.none)"));if(!els.length)return;
var need=els.map(function(e){return e.dataset.used}).filter(function(s,i,a){return a.indexOf(s)===i&&!(s in cache)});
(need.length?sb().then(function(c){return c.from("used_prices").select("slug,price,sales").in("slug",need)}).then(function(r){if(r.error)throw r.error;need.forEach(function(s){cache[s]=null});r.data.forEach(function(d){cache[d.slug]=d})}):Promise.resolve()).then(function(){els.forEach(function(e){show(e,cache[e.dataset.used])})},function(){els.forEach(function(e){e.textContent="Could not load. Try again"})})}
window.avUsed=used;
function toast(m){var t=$("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(function(){t.hidden=true},2200)}
function share(b){var u=new URL(b.dataset.share||location.pathname,"https://0xaudiovice.com");u.searchParams.set("utm_source","share");u.searchParams.set("utm_medium","referral");u.searchParams.set("utm_campaign",b.dataset.campaign||"page");
function done(m){ev("share",{method:m,content_type:b.dataset.campaign||"page",item_id:u.pathname})}
if(navigator.share)navigator.share({title:b.dataset.title||document.title,url:u.href}).then(function(){done("native")},function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u.href).then(function(){toast("Link copied");done("copy")},function(){prompt("Copy this link",u.href)});else prompt("Copy this link",u.href)}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-used],[data-share],[data-close],a[href^='http']");if(!t)return;
if(t.dataset.share!=null){share(t);return}
if(t.dataset.close!=null){t.closest("dialog").close();return}
if(t.dataset.used!=null){e.preventDefault();if(signedIn())return used();$("gate").showModal();ev("used_price_open",{item_id:t.dataset.used});return}
if(t.hostname!==location.hostname)ev("click_outbound",{link_url:t.href,link_domain:t.hostname,store:t.dataset.store,item_id:t.dataset.item})});
document.addEventListener("submit",function(e){var f=e.target;if(!f.matches("[data-signin]"))return;e.preventDefault();var em=f.querySelector("[type=email]"),ms=f.parentNode.querySelector(".ms"),v=em.value.trim();
if(f.company&&f.company.value)return;
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ms.textContent="Check that email address.";em.focus();return}
if(document.documentElement.dataset.private!=null){ms.textContent="Private build: sign-in emails are off until the site goes live.";return}
ms.textContent="Sending...";try{localStorage.setItem("av_next",location.pathname+location.search);localStorage.setItem("av_alerts","0")}catch(x){}
sb().then(function(c){return c.auth.signInWithOtp({email:v,options:{emailRedirectTo:location.origin+"/rig/"}})}).then(function(r){if(r.error)throw r.error;ms.textContent="Check your inbox and tap the link. Used prices open after that.";ev("generate_lead",{method:"used_prices"})}).catch(function(){ms.textContent="That did not send. Wait a minute and try again."})});
/* name search: any order, with or without spaces, mk4 = MKIV, prestige = PRE5TIGE */
function norm(s){return s.toLowerCase().replace(/pre5tige/g,"prestige").replace(/performer ?5 ?\+ ?2/g,"performer 7").replace(/mk[\s.-]*(iv|iii|ii|[234])(?![a-z0-9])/g,function(m,n){return"mk"+({ii:2,iii:3,iv:4}[n]||n)}).replace(/[^a-z0-9]+/g," ").trim()}
function hay(n){var a=n.toLowerCase().replace(/[^a-z0-9]+/g," "),b=norm(n);return" "+a+" "+b+" | "+a.replace(/ /g,"")+" "+b.replace(/ /g,"")}
function hit(h,q){var a=q.toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),b=norm(q);if(!a)return!q.trim();return[a,b].some(function(t){return h.indexOf(t.replace(/ /g,""))>-1||t.split(" ").every(function(w){return h.indexOf(w)>-1})})}
var sets;function load(){return sets=sets||fetch("/data/sets.json").then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(L){L.forEach(function(x){x.y=hay(x.n)});return L}).catch(function(e){sets=null;throw e})}
/* names with a word that starts with the query come first, then our rank, then the reviewers' */
function find(L,v){var f=" "+norm(v).split(" ")[0],o=function(x){return(x.y.indexOf(f)>-1?0:1e4)+(x.r||1e3+(x.k||999))};return L.filter(function(x){return hit(x.y,v)}).sort(function(a,b){return o(a)-o(b)})}
function link(x,o){var a=document.createElement("a");a.href="/iem/"+x.s+"/";if(!o){a.textContent=x.n;return a}
a.setAttribute("role","option");a.id="ho-"+x.s;a.tabIndex=-1;a.setAttribute("aria-selected","false");var g=document.createElement("span");g.className="th";if(x.i){var i=new Image;i.src=x.i;i.alt="";g.appendChild(i)}
var n=document.createElement("b"),k=document.createElement("span");n.textContent=x.n;k.className="po";k.textContent=x.r?"#"+x.r:x.k?"Reviewers #"+x.k:"";a.append(g,n,k);return a}
/* the search bar at the top of the page */
var hq=$("hq");if(hq){var hr=$("hr"),hn=$("hn"),at=-1,seq=0;
var shut=function(){seq++;hr.hidden=true;at=-1;hq.setAttribute("aria-expanded","false");hq.removeAttribute("aria-activedescendant")};
var pick=function(i){var o=hr.querySelectorAll("a");if(!o.length)return;at=(i+o.length)%o.length;o.forEach(function(a,j){a.setAttribute("aria-selected",j===at)});hq.setAttribute("aria-activedescendant",o[at].id);o[at].scrollIntoView({block:"nearest"})};
var fill=function(){var v=hq.value.trim(),me=++seq;if(!v){shut();hn.textContent="";return Promise.resolve([])}
return load().then(function(L){if(me!==seq)return[];var f=find(L,v),t=f.slice(0,8);hr.textContent="";at=-1;hq.removeAttribute("aria-activedescendant");t.forEach(function(x){hr.appendChild(link(x,1))});
if(!t.length){var p=document.createElement("p");p.textContent="No IEM matches that name.";hr.appendChild(p)}
hr.hidden=false;hr.scrollTop=0;hq.setAttribute("aria-expanded",t.length>0);hn.textContent=t.length?f.length+(f.length===1?" match":" matches"):"No IEM matches that name.";return t},function(){if(me===seq){hr.innerHTML="<p>Search did not load. Try again.</p>";hr.hidden=false}return[]})};
var go=function(a){ev("select_content",{content_type:"search",item_id:a.getAttribute("href").split("/")[2]});location.href=a.href};
hq.addEventListener("focus",function(){load().catch(function(){});if(hq.value.trim()&&hr.hidden)fill()});hq.addEventListener("input",fill);
hq.addEventListener("keydown",function(e){if(e.key==="Escape"){if(!hr.hidden){e.preventDefault();shut()}}else if((e.key==="ArrowDown"||e.key==="ArrowUp")&&!hr.hidden){e.preventDefault();pick(e.key==="ArrowDown"?at+1:at<0?-1:at-1)}});
hq.form.addEventListener("submit",function(e){e.preventDefault();var o=hr.querySelectorAll("a");if(at>-1&&!hr.hidden)return go(o[at]);fill().then(function(t){if(t.length)go(hr.querySelector("a"))})});
hr.addEventListener("click",function(e){var a=e.target.closest("a");if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();go(a)}});
document.addEventListener("pointerdown",function(e){if(!hq.form.contains(e.target))shut()});hq.form.addEventListener("focusout",function(e){if(e.relatedTarget&&!hq.form.contains(e.relatedTarget))shut()})}
/* list filters: price band buttons and the search box */
var list=$("rw");if(list){var band=0,q=$("q"),none=$("none"),rows=[].slice.call(list.children);
var run=function(){var s=q?q.value.toLowerCase().trim():"",n=0;rows.forEach(function(r){var ok=(!band||r.dataset.b==band)&&(!s||hit(r._h=r._h||hay(r.dataset.q),s));r.hidden=!ok;if(ok)n++});if(!none)return;none.hidden=n>0;none.textContent="No sets match. Try another price or name.";
/* nothing in this list: point to the sets we do have */
if(!n&&s)load().then(function(L){if(!q||q.value.toLowerCase().trim()!==s||none.hidden)return;var f=find(L,s).slice(0,3);if(!f.length)return;none.textContent="Not in this view. We do have ";f.forEach(function(x,i){if(i)none.append(i===f.length-1?" and ":", ");none.append(link(x))});none.append(".")}).catch(function(){})};
if(q)q.addEventListener("input",run);document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-band]");if(!b)return;band=+b.dataset.band;document.querySelectorAll("button[data-band]").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});run()});var u=new URLSearchParams(location.search).get("q");if(q&&u&&!q.value)q.value=u;if(q&&q.value)run()}
used()})();
/* sound match: show the picked set only (all of them show without JavaScript) */
(function(){var p=document.getElementById("ms1");if(!p)return;var L=document.querySelectorAll("[data-match]");
function show(s){L.forEach(function(x){x.hidden=x.id!==s})}
function fromHash(){var h=location.hash.slice(1);if(h&&p.querySelector('option[value="'+CSS.escape(h)+'"]'))p.value=h;show(p.value)}
p.addEventListener("change",function(){show(p.value);history.replaceState(null,"","#"+p.value)});addEventListener("hashchange",fromHash);fromHash()})();
