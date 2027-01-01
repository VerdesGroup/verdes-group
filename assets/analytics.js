/* GA4 consent-first integration. Production enabled after owner approval; see docs/analytics-release.md for checks. */
(() => {
  "use strict";
  const ID="G-YSN7CSTJKN", LIVE_ENABLED=true;
  const production=location.protocol==="https:"&&["verdes-group.de","www.verdes-group.de"].includes(location.hostname);
  if(production&&!LIVE_ENABLED)return;
  const path=location.pathname.replace(/\/index\.html$/,"/").replace(/\/?$/,"/");
  const areas={"/":"verdes_group","/kontakt/":"verdes_group","/ueber-uns/":"verdes_group","/datenschutz/":"verdes_group","/impressum/":"verdes_group","/objektservice/":"objektservice","/objektservice/treppenhausreinigung/":"objektservice","/objektservice/entruempelung/":"objektservice","/objektservice/fensterreinigung/":"objektservice","/objektservice/grund-und-endreinigung/":"objektservice","/objektservice/gartenpflege/":"objektservice","/objektservice/bueroreinigung/":"objektservice","/verkehrsleitung/":"verkehrsleitung","/verkehrsleitung/eu-lizenz-gruendung/":"verkehrsleitung","/verkehrsleitung/kosten/":"verkehrsleitung","/verkehrsleitung/ro/":"verkehrsleitung","/verkehrsleitung/ru/":"verkehrsleitung"};
  if(!Object.prototype.hasOwnProperty.call(areas,path))return;
  const area=areas[path], key="vg_analytics_consent_v1", days=180*86400, optout="ga-disable-"+ID;
  const denied={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
  const allowed={...denied,analytics_storage:"granted"};
  const translations={
    de:["Datenschutz-Einstellungen","Mit Ihrer Einwilligung nutzen wir Google Analytics 4 (Google Ireland Limited) für Besucherstatistik, Herkunft der Besucher und Kontaktinteraktionen. Dabei werden unter anderem pseudonyme Kennungen, Geräte-/Browserdaten, ungefähre Standortdaten und Nutzungsereignisse verarbeitet. Daten können auch in den USA verarbeitet werden. Keine Werbeprofile oder Formularinhalte. Die Website ist ohne Statistik nutzbar. Sie können Ihre Einwilligung jederzeit widerrufen.","Datenschutzerklärung","Nur notwendige","Statistik erlauben","Cookie-Einstellungen","Vorschau: Es werden keine Daten an Google gesendet.","Auswahl konnte nicht gespeichert werden. Statistik ist auf dieser Seite deaktiviert. Bitte prüfen Sie Ihre Browsereinstellungen."],
    ro:["Setări de confidențialitate","Cu acordul dvs. folosim Google Analytics 4 (Google Ireland Limited) pentru statistici privind vizitele, sursele vizitatorilor și interacțiunile de contact. Sunt prelucrate identificatori pseudonimi, informații despre dispozitiv și browser, locația aproximativă și evenimente de utilizare. Datele pot fi prelucrate și în SUA. Fără profiluri publicitare sau conținutul formularelor. Puteți utiliza site-ul fără statistici și retrage acordul oricând.","Confidențialitate","Doar necesare","Permite statistici","Setări cookie","Previzualizare: nu se trimit date către Google.","Opțiunea nu a putut fi salvată. Statisticile sunt dezactivate pe această pagină."],
    ru:["Настройки конфиденциальности","С вашего согласия Google Analytics 4 (Google Ireland Limited) используется для статистики посещений, источников посетителей и взаимодействий с контактами. Обрабатываются псевдонимные идентификаторы, данные устройства и браузера, приблизительное местоположение и события использования. Данные могут обрабатываться в США. Без рекламных профилей и содержимого форм. Сайт доступен без статистики; согласие можно отозвать в любой момент.","Конфиденциальность","Только необходимые","Разрешить статистику","Настройки cookie","Предпросмотр: данные в Google не передаются.","Не удалось сохранить выбор. Статистика на этой странице отключена."]
  };
  const [title,intro,details,reject,accept,settings,preview,error]=translations[(document.documentElement.lang||"de").split("-")[0]]||translations.de;
  let loaded=false,active=false,blocked=false,tag=null;
  window[optout]=true;
  function read(){
    try{
      const o=JSON.parse(localStorage.getItem(key)||"null"),age=Date.now()-o?.at;
      if(o?.v===1&&age>=0&&age<days*1000&&["allow","deny"].includes(o.choice))return o.choice;
      if(o)localStorage.removeItem(key);
    }catch{}
    return null;
  }
  function save(choice){
    try{localStorage.setItem(key,JSON.stringify({v:1,choice,at:Date.now()}));return read()===choice;}
    catch{try{localStorage.removeItem(key);}catch{}return false;}
  }
  function clearCookies(){
    for(const n of ["_ga","_ga_"+ID.slice(2)]){
      const exp=n+"=; Max-Age=0; Path=/; SameSite=Lax";
      document.cookie=exp+(location.protocol==="https:"?"; Secure":"");
      if(production){document.cookie=exp+"; Domain=verdes-group.de; Secure";document.cookie=exp+"; Domain="+location.hostname+"; Secure";}
    }
  }
  function stop(){
    active=false;window[optout]=true;
    if(tag)tag.remove();
    clearCookies();
  }
  function canTrack(){return !blocked&&production&&LIVE_ENABLED&&!location.search&&(!location.hash||["#anfrage","#rueckruf","#anfrage-treppenhausreinigung","#anfrage-entruempelung","#anfrage-fensterreinigung","#anfrage-grund-und-endreinigung","#anfrage-gartenpflege","#anfrage-bueroreinigung","#anfrage-eu-lizenz","#anfrage-verkehrsleitung","#voraussetzungen","#kosten","#fragen"].includes(location.hash))&&read()==="allow";}
  function page(){return location.origin+path;}
  function referrer(){try{const u=new URL(document.referrer);return ["https:","http:"].includes(u.protocol)?u.origin+"/":"";}catch{return "";}}
  function track(event,business,method){
    if(!active||!canTrack()||!["page_view","contact_click","generate_lead"].includes(event)||!["verdes_group","verkehrsleitung","objektservice"].includes(business))return;
    const p={send_to:ID,page_location:page(),page_referrer:referrer(),content_group:area,business_area:business};
    if(event==="contact_click"){if(!["phone","email","whatsapp"].includes(method))return;p.contact_method=method;}
    if(event==="generate_lead"){if(!["callback","inquiry"].includes(method))return;p.lead_type=method;}
    window.gtag("event",event,p);
  }
  function start(){
    if(active||!canTrack())return;
    if(loaded){location.reload();return;}
    window[optout]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag("consent","default",denied);
    window.gtag("consent","update",allowed);
    window.gtag("set","ads_data_redaction",true);
    window.gtag("js",new Date());
    window.gtag("config",ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:"none",cookie_expires:days,cookie_update:false,cookie_flags:"SameSite=Lax;Secure",page_location:page(),page_referrer:referrer(),content_group:area});
    loaded=active=true;
    tag=document.createElement("script");tag.async=true;tag.referrerPolicy="no-referrer";
    tag.src="https://www.googletagmanager.com/gtag/js?id="+ID;
    document.head.appendChild(tag);track("page_view",area);
  }
  function make(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value)n.textContent=value;return n;}
  const panel=make("section","vg-consent");panel.hidden=true;panel.setAttribute("role","region");panel.setAttribute("aria-labelledby","vg-consent-heading");
  const heading=make("h2","vg-consent-title",title);heading.id="vg-consent-heading";
  panel.append(heading,make("p","vg-consent-text",intro));
  const link=make("a","vg-consent-link",details);link.href="/datenschutz/#analytics-datenschutz";panel.append(link);
  if(!production)panel.append(make("p","vg-consent-preview",preview));
  const status=make("p","vg-consent-status");status.setAttribute("role","status");panel.append(status);
  const buttons=make("div","vg-consent-buttons"),no=make("button","vg-consent-choice",reject),yes=make("button","vg-consent-choice",accept);
  no.type=yes.type="button";buttons.append(no,yes);panel.append(buttons);document.body.append(panel);
  const footer=make("div","vg-consent-footer"),settingsButton=make("button","vg-consent-settings",settings);
  settingsButton.type="button";footer.append(settingsButton);(document.querySelector("footer")||document.body).append(footer);
  function open(focus){panel.hidden=false;status.textContent="";if(focus)no.focus();}
  function choose(choice){
    if(!save(choice)){blocked=true;stop();status.textContent=error;return;}
    blocked=false;panel.hidden=true;settingsButton.focus({preventScroll:true});
    if(choice==="allow")start();else{const was=loaded;stop();if(was)location.reload();}
  }
  no.addEventListener("click",()=>choose("deny"));yes.addEventListener("click",()=>choose("allow"));
  settingsButton.addEventListener("click",()=>open(true));
  document.querySelectorAll("[data-vg-consent-settings]").forEach(b=>{b.hidden=false;b.addEventListener("click",()=>open(true));});
  document.addEventListener("click",e=>{
    const a=e.target?.closest?.("a[href]");if(!a||!active)return;
    let business=area;
    if(path==="/kontakt/"){
      if(a.closest(".contact-card-objekt"))business="objektservice";
      else if(a.closest(".contact-card-verkehr"))business="verkehrsleitung";
      else return;
    }else if(area==="verdes_group")return;
    const href=a.getAttribute("href")||"";let method="";
    if(/^tel:/i.test(href))method="phone";
    else if(/^mailto:/i.test(href))method="email";
    else{try{const u=new URL(href,location.origin);if(u.protocol==="https:"&&["wa.me","api.whatsapp.com","web.whatsapp.com"].includes(u.hostname))method="whatsapp";}catch{}}
    if(method)track("contact_click",business,method);
  },true);
  document.addEventListener("vg:callback-success",()=>{if(area==="verkehrsleitung")track("generate_lead",area,"callback");});
  document.addEventListener("vg:inquiry-success",()=>{if(["objektservice","verkehrsleitung"].includes(area))track("generate_lead",area,"inquiry");});
  function sync(){
    const choice=read();
    if(choice==="allow"&&!blocked){panel.hidden=true;start();}
    else{if(active){stop();location.reload();return;}if(!choice)open(false);else if(!blocked)panel.hidden=true;}
  }
  window.addEventListener("storage",e=>{if(e.key===key||e.key===null)sync();});
  window.addEventListener("pageshow",e=>{if(e.persisted)sync();});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)sync();});
  window.setInterval(()=>{if(active&&read()!=="allow"){stop();location.reload();}},30000);
  const choice=read();if(choice==="allow")start();else{clearCookies();if(!choice)open(false);}
})();
