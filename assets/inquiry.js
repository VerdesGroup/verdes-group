(() => {
"use strict";
document.querySelectorAll(".vg-inquiry-form").forEach(form=>{
 const status=form.querySelector("[data-inquiry-status]"), confirmation=form.parentElement.querySelector("[data-inquiry-confirmation]"), submit=form.querySelector("button[type=submit]");
 if(!status||!confirmation||!submit||!window.fetch||!window.URLSearchParams)return;
 let pending=false;
 form.addEventListener("submit",async event=>{
  event.preventDefault();
  if(pending||!form.reportValidity())return;
  const data=new URLSearchParams(new FormData(form));
  pending=true;submit.disabled=true;form.setAttribute("aria-busy","true");
  status.hidden=false;status.classList.remove("callback-error");status.textContent="Wird gesendet …";
  try{
   const response=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:data.toString()});
   if(!response.ok)throw new Error("Unconfirmed submission");
   form.reset();form.hidden=true;confirmation.hidden=false;confirmation.focus();
   if(!data.get("website"))document.dispatchEvent(new CustomEvent("vg:inquiry-success"));
  }catch{status.classList.add("callback-error");status.textContent="Die Übermittlung konnte nicht bestätigt werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt per Telefon oder E-Mail.";}
  finally{pending=false;submit.disabled=false;form.removeAttribute("aria-busy");}
 });
});
})();