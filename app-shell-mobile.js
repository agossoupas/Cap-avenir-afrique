(function(){
"use strict";
if(document.querySelector(".caa-appbar"))return;
var path=(location.pathname.split("/").pop()||"index.html").toLowerCase();
var current=path==="index.html"?"home":path==="emplois.html"?"offers":path==="bourses.html"?"scholarships":path==="favoris.html"?"favorites":path==="espace-candidat.html"?"profile":"";
var bar=document.createElement("div");bar.className="caa-appbar";
bar.innerHTML='<a class="caa-app-brand" href="index.html" aria-label="Accueil Cap Avenir Afrique">C</a><form class="caa-app-search" action="emplois.html" method="get" role="search"><span aria-hidden="true">⌕</span><input name="q" type="search" aria-label="Rechercher une opportunité" placeholder="Emploi, stage, domaine…"><button type="submit">Chercher</button></form>';
var nav=document.createElement("nav");nav.className="caa-bottom-nav";nav.setAttribute("aria-label","Navigation de l’application");
var items=[["home","index.html","⌂","Accueil"],["offers","emplois.html","⌕","Offres"],["scholarships","bourses.html","◇","Bourses"],["favorites","favoris.html","★","Favoris"],["profile","espace-candidat.html","◎","Profil"]];
items.forEach(function(item){var a=document.createElement("a");a.href=item[1];a.innerHTML='<span class="caa-nav-icon" aria-hidden="true">'+item[2]+'</span><span>'+item[3]+'</span>';if(current===item[0])a.setAttribute("aria-current","page");nav.appendChild(a)});
document.body.insertBefore(bar,document.body.firstChild);document.body.appendChild(nav);
var params=new URLSearchParams(location.search),q=params.get("q");if(q)bar.querySelector("input").value=q;
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduce){
 var splash=document.createElement("div");splash.className="caa-splash";splash.setAttribute("role","status");splash.setAttribute("aria-label","Ouverture de Cap Avenir Afrique");
 splash.innerHTML='<div class="caa-splash-mark">C<span>↗</span></div><div class="caa-splash-name">CAP AVENIR AFRIQUE</div><div class="caa-splash-tag">INFORMER · ORIENTER · INSPIRER</div><div class="caa-splash-track"><i></i></div>';
 document.body.appendChild(splash);
 window.setTimeout(function(){splash.classList.add("caa-splash-out");window.setTimeout(function(){if(splash.parentNode)splash.parentNode.removeChild(splash)},380)},720);
}
document.addEventListener("click",function(e){var link=e.target.closest("a");if(!link||link.target==="_blank"||link.origin!==location.origin||link.hash||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;if(reduce)return;var href=link.getAttribute("href");if(!href||href.charAt(0)==="#"||href.indexOf("mailto:")===0||href.indexOf("tel:")===0)return;document.documentElement.classList.add("caa-page-leaving")});
})();
