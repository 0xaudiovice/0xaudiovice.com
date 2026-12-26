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
/* list filters: price band buttons and the search box */
var list=$("rw");if(list){var band=0,q=$("q"),none=$("none"),rows=[].slice.call(list.children);
var run=function(){var s=q?q.value.toLowerCase().trim():"",n=0;rows.forEach(function(r){var ok=(!band||r.dataset.b==band)&&(!s||r.dataset.q.indexOf(s)>-1);r.hidden=!ok;if(ok)n++});if(none)none.hidden=n>0};
if(q)q.addEventListener("input",run);document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-band]");if(!b)return;band=+b.dataset.band;document.querySelectorAll("button[data-band]").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});run()});if(q&&q.value)run()}
used()})();
/* sound match: show the picked set only (all of them show without JavaScript) */
(function(){var p=document.getElementById("ms1");if(!p)return;var L=document.querySelectorAll("[data-match]");
function show(s){L.forEach(function(x){x.hidden=x.id!==s})}
function fromHash(){var h=location.hash.slice(1);if(h&&p.querySelector('option[value="'+CSS.escape(h)+'"]'))p.value=h;show(p.value)}
p.addEventListener("change",function(){show(p.value);history.replaceState(null,"","#"+p.value)});addEventListener("hashchange",fromHash);fromHash()})();
