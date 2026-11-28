/* Cache local des opportunités pour une consultation limitée hors connexion. */
(function(){
"use strict";
var KEY="caa_offres_cache_v1",MAX=300;
function read(){try{var v=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(v)?v:[]}catch(_){return []}}
function save(rows){try{var map=new Map();read().forEach(function(o){if(o&&o.id!=null)map.set(String(o.id),o)});(Array.isArray(rows)?rows:[]).forEach(function(o){if(o&&o.id!=null)map.set(String(o.id),o)});var values=Array.from(map.values()).sort(function(a,b){return new Date(b.created_at||0)-new Date(a.created_at||0)}).slice(0,MAX);localStorage.setItem(KEY,JSON.stringify(values));localStorage.setItem(KEY+"_saved_at",new Date().toISOString());return values.length}catch(e){console.warn("Cache local indisponible :",e);return 0}}
function byIds(ids){var wanted=new Set((ids||[]).map(String));return read().filter(function(o){return wanted.has(String(o.id))})}
window.CAAOffline={saveOffers:save,getOffers:read,getOffersByIds:byIds,savedAt:function(){try{return localStorage.getItem(KEY+"_saved_at")}catch(_){return null}}};
})();