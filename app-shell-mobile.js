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
  var params=new URLSearchParams(location.search),q=params.get("q");var field=bar.querySelector("input");if(q)field.value=q;
})();
