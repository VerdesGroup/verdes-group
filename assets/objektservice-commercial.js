(() => {
"use strict";
const quick=document.querySelector(".os-quick");
const form=document.querySelector('form[name="anfrage-objektservice"]');
const target=document.getElementById("anfrage");
if(!quick||!form||!target)return;
const service=form.elements.namedItem("dienstleistung");
const interval=form.elements.namedItem("intervall");
const place=form.elements.namedItem("einsatzort");
const summary=quick.querySelector("[data-quick-summary]");
const next=quick.querySelector("[data-quick-next]");
if(!service||!interval||!summary||!next)return;
function read(name){return quick.querySelector('input[name="'+name+'"]:checked')?.value||"";}
function valid(select,value){return Array.from(select.options).some(option=>option.value===value&&!option.disabled);}
function refresh(){summary.textContent=[read("os-quick-service"),read("os-quick-interval")].filter(Boolean).join(" · ");}
function transfer(serviceValue,intervalValue){
 if(form.hidden)return;
 if(valid(service,serviceValue)){service.value=serviceValue;service.dispatchEvent(new Event("change",{bubbles:true}));}
 if(intervalValue&&valid(interval,intervalValue)){interval.value=intervalValue;interval.dispatchEvent(new Event("change",{bubbles:true}));}
 target.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 (place||service).focus({preventScroll:true});
}
quick.addEventListener("change",refresh);
next.addEventListener("click",()=>transfer(read("os-quick-service"),read("os-quick-interval")));
document.querySelectorAll(".os-commercial [data-quick-service]").forEach(link=>{
 link.addEventListener("click",event=>{
  if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||form.hidden)return;
  const value=link.dataset.quickService;
  if(!valid(service,value))return;
  event.preventDefault();
  transfer(value,"");
 });
});
document.addEventListener("vg:inquiry-success",()=>{quick.hidden=true;});
function preselectFromAnchor(){
 const selections={"#anfrage-treppenhausreinigung":"Treppenhausreinigung","#anfrage-entruempelung":"Entrümpelung","#anfrage-fensterreinigung":"Fensterreinigung","#anfrage-grund-und-endreinigung":"Grund- und Endreinigung","#anfrage-gartenpflege":"Grünpflege","#anfrage-bueroreinigung":"Büroreinigung"};
 if(!Object.prototype.hasOwnProperty.call(selections,location.hash)||form.hidden)return;
 transfer(selections[location.hash],"");
}
window.addEventListener("hashchange",preselectFromAnchor);
refresh();quick.hidden=false;
preselectFromAnchor();
})();