/* Medição de visitas e cliques (opcional).
   1) Crie uma conta no Google Analytics 4 (analytics.google.com) e copie o "ID de métricas" (começa com G-).
   2) Cole aqui entre as aspas e suba o arquivo no GitHub. Sem ID, nada é medido nem enviado. */
(function(){
  var GA_ID = "G-8ME918VR7C";

  window.dataLayer = window.dataLayer || [];
  window.smTrack = function(name, params){
    if(!GA_ID) return;
    try{ window.gtag("event", name, params || {}); }catch(_){}
  };
  if(!GA_ID) return;
  window.gtag = function(){ window.dataLayer.push(arguments); };
  var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, {anonymize_ip: true});

  // cliques no WhatsApp e no Instagram
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[href]"); if(!a) return;
    var h = a.href || "";
    if(/wa\.me|api\.whatsapp/.test(h)) smTrack("clique_whatsapp", {pagina: location.pathname, etapa: "clique"});
    else if(/instagram\.com|ig\.me/.test(h)) smTrack("clique_instagram", {pagina: location.pathname, etapa: "clique"});
  }, true);
})();
