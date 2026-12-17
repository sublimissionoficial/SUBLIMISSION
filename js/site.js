/* Sublimission - script comum das páginas */
var WHATSAPP = (window.SM && SM.whatsapp) || "5521995851494";
var SHEET_URL = (window.SM && SM.sheetUrl) || "";
var IG_USER = "sublimission_";
(function(){
  var $ = function(id){return document.getElementById(id)};
  var sentLogKeys={};
  function hashKey(txt){ var h=5381,i; for(i=0;i<txt.length;i++) h=((h<<5)+h+txt.charCodeAt(i))>>>0; return h.toString(36).toUpperCase(); }
  function logOrder(d){
    if(!SHEET_URL) return false;
    try{
      d.idempotencyKey=d.idempotencyKey||("P-"+hashKey(JSON.stringify(d)));
      if(sentLogKeys[d.idempotencyKey]) return false;
      sentLogKeys[d.idempotencyKey]=true;
      d.id=d.id||d.idempotencyKey; d.pagina=location.href.split("#")[0];
      fetch(SHEET_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}).catch(function(){});
      return true;
    }catch(_){ return false; }
  }
  window.smHashKey=hashKey; window.smLogOrder=logOrder;
  // vídeo do topo
  var v=$("reel"), pb=$("pauseBtn");
  if(v&&pb){
    pb.addEventListener("click",function(){ if(v.paused){ v.play(); pb.textContent="❚❚"; pb.setAttribute("aria-label","Pausar vídeo"); } else { v.pause(); pb.textContent="▶"; pb.setAttribute("aria-label","Reproduzir vídeo"); } });
    if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){ v.removeAttribute("autoplay"); v.pause(); pb.textContent="▶"; }
  }
  // links diretos para o WhatsApp
  document.querySelectorAll("[data-contact]").forEach(function(a){
    var p=a.getAttribute("data-produto"), m="Olá, Sublimission! Quero fazer um orçamento"+(p?" de: "+p:"")+".";
    a.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m); a.target="_blank"; a.rel="noopener";
  });
  document.querySelectorAll("[data-wa]").forEach(function(a){
    a.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(a.getAttribute("data-wa")); a.target="_blank"; a.rel="noopener";
  });
  // contador do carrinho (carrinho único, da loja)
  function cartCount(){ try{ var s=JSON.parse(localStorage.getItem("sm-loja-cart")||"[]"); return Array.isArray(s)?s.reduce(function(n,l){ var q=l&&Number.isInteger(l.qty)?Math.min(99,Math.max(0,l.qty)):0; return n+q; },0):0; }catch(_){ return 0; } }
  function badge(){ var n=cartCount(); document.querySelectorAll(".cartlink .cnt").forEach(function(c){ c.hidden=!n; c.textContent=n; });
    var f=$("fab"); if(f) f.classList.toggle("show", n>0); }
  badge(); window.addEventListener("storage",badge); window.addEventListener("pageshow",badge); window.smBadge=badge;
  // menu
  var burger=$("burger"), menu=$("menu");
  if(burger&&menu){
    function setMenu(o){ menu.hidden=!o; burger.setAttribute("aria-expanded",o?"true":"false"); burger.setAttribute("aria-label",o?"Fechar menu":"Abrir menu"); }
    burger.addEventListener("click",function(){ setMenu(menu.hidden); });
    menu.addEventListener("click",function(e){ if(e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") setMenu(false); });
    window.addEventListener("resize",function(){ if(window.innerWidth>1180) setMenu(false); });
  }
  // galeria Uchiha
  document.querySelectorAll(".th").forEach(function(b){ b.addEventListener("click",function(){
    var m=$("uMain"); if(!m) return; m.src=b.getAttribute("data-src"); m.alt=b.getAttribute("data-alt");
    document.querySelectorAll(".th").forEach(function(o){ o.classList.toggle("on",o===b); o.setAttribute("aria-pressed",String(o===b)); }); }); });
  // tabela de medidas
  var modal=$("modal");
  if(modal&&$("sizeBtn")){
    var modalOpener=null;
    function closeM(){ if(modal.hidden) return; modal.hidden=true; document.documentElement.style.overflow=""; if(modalOpener&&modalOpener.focus) modalOpener.focus(); }
    $("sizeBtn").addEventListener("click",function(){ modalOpener=document.activeElement; modal.hidden=false; document.documentElement.style.overflow="hidden"; $("mclose").focus(); });
    $("mclose").addEventListener("click",closeM);
    modal.addEventListener("click",function(e){ if(e.target===modal) closeM(); });
    document.addEventListener("keydown",function(e){
      if(modal.hidden) return;
      if(e.key==="Escape") closeM();
      else if(e.key==="Tab"){
        var f=[].slice.call(modal.querySelectorAll("button,a[href],input,select,textarea,[tabindex]:not([tabindex='-1'])")).filter(function(el){return !el.disabled&&el.offsetParent!==null;});
        if(!f.length) return;
        var first=f[0],last=f[f.length-1];
        if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
        else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
      }
    });
  }
  // setas/Home/End nos grupos de radio customizados
  document.addEventListener("keydown",function(e){
    var t=e.target; if(!t||t.getAttribute("role")!=="radio") return;
    if(["ArrowRight","ArrowDown","ArrowLeft","ArrowUp","Home","End"].indexOf(e.key)<0) return;
    var group=t.closest("[role='radiogroup']"); if(!group) return;
    var opts=[].slice.call(group.querySelectorAll("[role='radio']")); if(!opts.length) return;
    var i=opts.indexOf(t), n=i;
    if(e.key==="Home") n=0; else if(e.key==="End") n=opts.length-1;
    else if(e.key==="ArrowRight"||e.key==="ArrowDown") n=(i+1)%opts.length;
    else n=(i-1+opts.length)%opts.length;
    e.preventDefault(); opts[n].focus(); opts[n].click();
  });
  // seletor "Como está a sua arte?" (Personalização)
  (function(){
    var opts=[].slice.call(document.querySelectorAll(".artopt[data-arte]")); if(!opts.length) return;
    var price=$("completaPrice"), status=$("arteStatus"), buy=$("completaBuy");
    var labels={pronta:"Arte pronta selecionada: personalização completa por R$ 170,00 + frete.",
      vetorizar:"Vetorização selecionada: R$ 170,00 + R$ 40,00 = R$ 210,00 + frete.",
      custom:"Arte customizada selecionada: personalização completa por R$ 170,00 + frete; valor da arte combinado no WhatsApp."};
    function apply(v,save){
      if(["pronta","vetorizar","custom"].indexOf(v)<0) v="pronta";
      opts.forEach(function(o){ var on=o.getAttribute("data-arte")===v; o.setAttribute("aria-checked",String(on)); o.classList.toggle("on",on); });
      if(price) price.innerHTML="<small>R$</small>"+(v==="vetorizar"?"210,00":"170,00")+"<span class=\"frete\">+ frete</span>";
      if(status) status.textContent=labels[v];
      if(buy) buy.href="loja.html#/produto/completa";
      if(save!==false){ try{
        localStorage.setItem("sm-arte-escolha",v);
        var pv={}; try{ pv=JSON.parse(localStorage.getItem("sm-previa")||"{}")||{}; }catch(_){}
        pv.arteEscolha=v; localStorage.setItem("sm-previa",JSON.stringify(pv));
      }catch(_){} }
    }
    var initial="pronta";
    try{ initial=localStorage.getItem("sm-arte-escolha")||initial; }catch(_){}
    apply(initial,false);
    opts.forEach(function(o){ o.addEventListener("click",function(){ apply(o.getAttribute("data-arte"),true); }); });
  })();
  // prévia do nome no kimono e na camisa
  (function(){
    var st=$("pvStage"); if(!st) return;
    var N=$("pvN"),A=$("pvA"),At=$("pvAt"),Ai=$("pvAi"),I=$("pvI"),L=$("pvL"),M=$("pvM"),K=$("pvK");
    var S={mode:"kimono",cor:"#0b0b0b",corNome:"Preto",fonte:"Esportiva",ff:"'Saira Condensed',sans-serif",fs:"italic",fw:"900",estilo:"Sólido",sty:"solid",kim:"Branco",kk:"branco",cam:"Preto",ck:"preto",ccol:"#15161a"};
    var LAY={kimono:{n:.166,l:.214,a:.35,ah:.27,i:.789,m:.117},camisa:{n:.29,l:.345,a:.52,ah:.28,i:.8,m:.225}};
    function shirtUri(c){ var d="M335 150 Q450 205 565 150 L735 205 L875 360 L760 470 L725 430 L738 1080 L162 1080 L175 430 L140 470 L25 360 L165 205 Z";
      var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1194"><defs><linearGradient id="s" x1="0" x2="1"><stop offset="0" stop-opacity=".42"/><stop offset=".24" stop-opacity="0"/><stop offset=".76" stop-opacity="0"/><stop offset="1" stop-opacity=".42"/></linearGradient><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs><rect width="900" height="1194" fill="#050914"/><path d="'+d+'" fill="'+c+'"/><path d="'+d+'" fill="url(#s)"/><path d="'+d+'" fill="url(#v)"/><path d="M322 140 Q450 222 578 140 L566 164 Q450 240 334 164 Z" fill="#000" fill-opacity=".38"/><path d="M735 205 Q752 330 725 430 M165 205 Q148 330 175 430" stroke="#000" stroke-opacity=".28" stroke-width="3" fill="none"/><path d="M178 1056 H722" stroke="#000" stroke-opacity=".3" stroke-width="3" stroke-dasharray="10 7"/></svg>';
      return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg); }
    function fit(el,mw,mh,base){ var w=st.clientWidth; if(!w) return; var f=w*base/100; el.style.fontSize=f+"px";
      var n=0; while(n++<40 && f>6 && (el.scrollWidth>w*mw/100+1 || (mh && el.scrollHeight>w*mh/100*1.19+1))){ f*=.94; el.style.fontSize=f+"px"; } }
    function fillSum(cam){ $("sP").textContent=cam?"Camisa de treino":"Kimono"; $("sC").textContent=cam?S.cam:S.kim; $("sF").textContent=S.fonte; $("sV").textContent=cam?"R$ 100,00 + frete":"R$ 170,00 + frete"; }
    function normalizeIg(raw){
      var v=(raw||"").trim();
      if(!v) return {value:"",valid:true,empty:true};
      var h=v.replace(/^@+/,"");
      var valid=/^[A-Za-z0-9._]{1,30}$/.test(h)&&h.charAt(0)!=="."&&h.charAt(h.length-1)!=="."&&h.indexOf("..")<0;
      return {value:valid?"@"+h:"",valid:valid,empty:false,handle:h};
    }
    function counters(){
      [["pvNome","pvNomeCount"],["pvArte","pvArteCount"],["pvIg","pvIgCount"]].forEach(function(pair){
        var el=$(pair[0]),c=$(pair[1]); if(el&&c) c.textContent=el.value.length+"/"+el.maxLength;
      });
    }
    function igState(){
      var r=normalizeIg($("pvIg").value), err=$("pvIgError");
      if(err) err.hidden=r.valid;
      $("pvIg").setAttribute("aria-invalid",String(!r.valid));
      return r;
    }
    function up(){
      var cam=S.mode==="camisa"; counters(); igState(); waLink(); fillSum(cam);
      var nome=$("pvNome").value.trim(), arte=$("pvArte").value.trim(), ig=normalizeIg($("pvIg").value);
      N.textContent=(nome||"NOME").toUpperCase(); N.classList.toggle("pv-empty",!nome);
      At.textContent=(arte||"SUA LOGO AQUI").toUpperCase(); At.classList.toggle("pv-empty",!arte);
      I.textContent=(ig.valid&&ig.value?ig.value:"@SEUINSTAGRAM").toUpperCase(); I.classList.toggle("pv-empty",!ig.value);
      st.style.setProperty("--pc",S.cor);
      st.setAttribute("data-m",S.mode);
      var title=$("pvVisualTitle"); if(title) title.textContent=cam?"Visual da camisa":"Visual do kimono";
      N.className="pv-t pv-n"+(S.sty==="solid"?"":" s-"+S.sty)+(!nome?" pv-empty":"");
      L.hidden=!$("pvLine").checked||!nome; M.hidden=false;
      N.style.fontSize=""; I.style.fontSize=""; A.style.fontSize="";
      At.style.display=(!Ai.hidden&&!arte)?"none":"";
      var w=st.clientWidth; if(!w) return;
      N.style.fontSize=(w*.11)+"px"; I.style.fontSize=(w*.062)+"px";
      fit(N,48,0,11); fit(I,56,0,6.2);
      if(Ai.hidden||arte){ A.style.fontSize=(w*.15)+"px"; var f=w*.15,n=0,ah=cam?.28:.27; while(n++<40&&f>6&&(At.scrollWidth>w*.62+1||At.offsetHeight>w*ah*1.19)){ f*=.94; A.style.fontSize=f+"px"; } }
    }
    ["pvNome","pvArte","pvIg"].forEach(function(id){ $(id).addEventListener("input",up); });
    ["pvLine"].forEach(function(id){ $(id).addEventListener("change",up); });
    function radios(sel,fn){ document.querySelectorAll(sel).forEach(function(b){ b.addEventListener("click",function(){
      document.querySelectorAll(sel).forEach(function(o){ o.setAttribute("aria-checked", String(o===b)); }); fn(b); up(); }); }); }
    function autoCor(dark){ var sw=document.querySelectorAll(".sw");
      if(dark&&S.cor==="#0b0b0b"){ sw.forEach(function(o){ if(o.getAttribute("data-n")==="Branco") o.click(); }); }
      if(!dark&&S.cor==="#f4f4f4"){ sw.forEach(function(o){ if(o.getAttribute("data-n")==="Preto") o.click(); }); } }
    var KIMPRETO="data:image/jpeg;base64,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vNm3KEe4o+rzQ1i6bNadjBPhjgOCSAOlXdFbzZxuAwvQHgkVz8esQyMhng3EHqrV0WlXlhJcBkuArD7qtxUyhJLVDpzjKWjOsc/u8jHTmsa+uBCbh1OCEJ/IVfEm6Mlec1ky2E+r67b6TBkvfvHbgezH5j+WaxpxvKx11Z8sLn1x8I444/hn4bESKitZRuQoxyRkn8zXXiqWi6dBpOk2en2i7be1iWJB6ADFXa9I8EKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAqhr1mmo6NfWUp2pcQPETnH3hjr+NX64/wCK/imDwh4LvdSuIUuG4jjhY4Dsen4Dr+FAHxnqdteeDNfFhr1q8d5aHBUEEMv8LZ+lZmpeKp5rgPbDaoHRhkZ/rWX4h1m61zVrm/v5WkmncuxY5/D6VmZJ6D86SoxTvY1eInbluTTTyTSM8jEsxyfrUJYDrTSvcnNKAOwrUxDePf8ACjd/smlooAMtnpRlvajPNGfegA+f2o+bPajI9aXIpgJ82e3vRlvT9aXNKDSATJ9DRv5wcilNFIABHrSqxUgg03AznFG3HQmmB0OjeI7i0lRZnLQfxDGa9j+AFvaeJfiOmps21NLh3pEWALO2Rux3AH86+e8kdRx61qeHNbvNA1WC/wBNneGaJsgr3HcH1FZunG/N1NfbT5eRvQ/R5JEckI6sR1wc0+uC+Dniy38YeFF1GK3jhmRvKlVTk5A7nr713cTb41Yqy5GdrdRQZjqKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAr5I/a08VSXvie30GCTNvZIHdR3kb1+gxX1Vrd+ml6ReX0uNltE0pycZwM1+ePjLXZ/EfiW/1W7C+dcylyFGAKcdRGIRnk9aCR60HnqfyoxjtVgIT6DNJ81O6UZFMBOfU0ADPU0Z9iaAT/dP40AAUDjFKAPSjk44pOfagBcL0xRgZ6Uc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";
    function applyBase(){
      if(S.mode==="kimono"){ K.src=S.kk==="branco"?"img/kimono-limpo.jpg":S.kk==="preto"?KIMPRETO:"img/kimono-"+S.kk+".jpg"; st.setAttribute("data-k",S.kk); autoCor(S.kk!=="branco"); }
      else { K.src=shirtUri(S.ccol); st.setAttribute("data-k",S.ck==="branco"?"branco":"preto"); autoCor(S.ck!=="branco"); }
    }
    radios(".kc2",function(b){ S.kim=b.getAttribute("data-n"); S.kk=b.getAttribute("data-k"); applyBase(); });
    radios(".cc2",function(b){ S.cam=b.getAttribute("data-n"); S.ck=b.getAttribute("data-k"); S.ccol=b.getAttribute("data-col"); applyBase(); });
    radios(".sw",function(b){ S.cor=b.getAttribute("data-c"); S.corNome=b.getAttribute("data-n"); });
        radios(".fo",function(b){ S.fonte=b.textContent; S.ff=b.getAttribute("data-ff"); S.fs=b.getAttribute("data-fs"); S.fw=b.getAttribute("data-fw");
      st.style.setProperty("--pf",S.ff); st.style.setProperty("--pi",S.fs); st.style.setProperty("--pw",S.fw);
      if(document.fonts&&document.fonts.load){ document.fonts.load((S.fs==="italic"?"italic ":"")+S.fw+" 40px "+S.ff.split(",")[0]).then(up).catch(up); } });
    document.querySelectorAll(".md").forEach(function(b){ b.addEventListener("click",function(){
      S.mode=b.getAttribute("data-m"); var cam=S.mode==="camisa";
      document.querySelectorAll(".md").forEach(function(o){ var on=o===b; o.classList.toggle("on",on); o.setAttribute("aria-pressed",String(on)); });
      $("pvKim").hidden=cam; $("pvCam").hidden=!cam;
      $("pvAdd").setAttribute("href",cam?"loja.html#/camisas":"loja.html#/produto/completa");
      $("pvPr").textContent=cam?"Camisa personalizada: R$ 100,00 + frete.":"Personalização completa: R$ 170,00 + frete.";
      K.alt=cam?"Prévia da camisa de treino, vista das costas":"Prévia do kimono, vista das costas";
      applyBase(); up(); }); });
    function fileError(msg){ var e=$("pvFileError"); if(e){ e.textContent=msg||""; e.hidden=!msg; } }
    if($("pvFileBtn")) $("pvFileBtn").addEventListener("click",function(){ $("pvFile").click(); });
    $("pvFile").addEventListener("change",function(){
      var input=this, f=input.files&&input.files[0]; if(!f) return;
      var allowed=["image/png","image/jpeg","image/webp"];
      function fail(msg){ fileError(msg); input.value=""; }
      if(allowed.indexOf(f.type)<0) return fail("Formato não aceito. Envie a logo em PNG, JPG ou WebP.");
      if(f.size>8*1024*1024) return fail("Arquivo muito grande. Envie uma logo de até 8 MB.");
      var url=URL.createObjectURL(f), probe=new Image();
      probe.onload=function(){
        var w=probe.naturalWidth,h=probe.naturalHeight; URL.revokeObjectURL(url);
        if(!w||!h) return fail("Não consegui ler essa imagem. Tente outro arquivo.");
        if(w>6000||h>6000||w*h>25000000) return fail("Imagem grande demais. Reduza para até 6000 × 6000 pixels e tente de novo.");
        if(w<80||h<80) return fail("Imagem muito pequena e pode ficar borrada. Envie uma logo maior.");
        var r=new FileReader();
        r.onload=function(){
          var check=new Image();
          check.onload=function(){ Ai.src=r.result; Ai.hidden=false; At.hidden=false; $("pvRm").hidden=false; fileError(""); up(); };
          check.onerror=function(){ fail("Não consegui abrir essa logo. Tente outro arquivo."); };
          check.src=r.result;
        };
        r.onerror=function(){ fail("Não consegui ler o arquivo. Tente novamente."); };
        r.readAsDataURL(f);
      };
      probe.onerror=function(){ URL.revokeObjectURL(url); fail("Arquivo inválido ou corrompido. Envie a logo em PNG, JPG ou WebP."); };
      probe.src=url;
    });
    $("pvRm").addEventListener("click",function(){ Ai.hidden=true; Ai.removeAttribute("src"); At.hidden=false; $("pvRm").hidden=true; $("pvFile").value=""; fileError(""); up(); if($("pvFileBtn")) $("pvFileBtn").focus(); });
    $("pvAdd").addEventListener("click",function(){
      var ig=normalizeIg($("pvIg").value), arteEscolha="pronta";
      try{ arteEscolha=localStorage.getItem("sm-arte-escolha")||arteEscolha; }catch(_){}
      try{ localStorage.setItem("sm-previa",JSON.stringify({nome:$("pvNome").value.trim(),arte:$("pvArte").value.trim(),ig:ig.valid?ig.value:"",cor:S.corNome,kimono:S.mode==="kimono"?S.kim:"",camisa:S.mode==="camisa"?S.cam:"",modo:S.mode,fonte:S.fonte,estilo:S.estilo,arteEscolha:arteEscolha,logo:!Ai.hidden})); }catch(_){}
      if(window.smTrack) smTrack("simulador_pedir",{modo:S.mode,etapa:"ir_para_loja",currency:"BRL",value:S.mode==="camisa"?100:170});
    });
    /* ---- imagem da arte (copiada para colar no WhatsApp) ---- */
    function load(src){ return new Promise(function(res,rej){ var i=new Image(); i.onload=function(){res(i)}; i.onerror=rej; i.src=src; }); }
    function buildMsg(d){
      var cam=d.mode==="camisa";
      var L2=["Olá, Sublimission! Montei o meu pedido no simulador do site:","",
        "*Produto:* "+(cam?"Camisa de treino personalizada":"Kimono, personalização completa (traga o seu kimono que personalizamos)"),
        "*Cor "+(cam?"da camisa":"do kimono")+":* "+(cam?d.cam:d.kim),
        "*Nome:* "+(d.nome||"(sem nome)"),
        "*Arte:* "+(d.logoSrc?"vou enviar a minha logo"+(d.arte?" — "+d.arte:""):(d.arte||"(a combinar)")),
        "*Instagram:* "+(d.ig||"(sem)"),
        "*Fonte:* "+d.fonte,
        "*Cor da estampa:* "+d.corNome,
        "*Linha sob o nome:* "+(d.line&&d.nome?"sim":"não")+"  |  *Símbolo Sublimission:* sim",
        "*Valor:* "+(cam?"R$ 100,00":"R$ 170,00")+" + frete","","Ciente: a arte da prévia é de uso exclusivo da Sublimission."];
      return L2.join("\n");
    }
    function snapshot(withKey){
      var ig=normalizeIg($("pvIg").value);
      var d={mode:S.mode,cor:S.cor,corNome:S.corNome,fonte:S.fonte,ff:S.ff,fs:S.fs,fw:S.fw,estilo:S.estilo,sty:S.sty,
        kim:S.kim,kk:S.kk,cam:S.cam,ck:S.ck,ccol:S.ccol,baseSrc:K.src,logoSrc:Ai.hidden?"":Ai.src,
        nome:$("pvNome").value.trim(),arte:$("pvArte").value.trim(),ig:ig.valid?ig.value:"",igValid:ig.valid,
        line:$("pvLine").checked,total:S.mode==="camisa"?100:170};
      d.msg=buildMsg(d);
      if(withKey) d.idempotencyKey="SIM-"+hashKey(d.msg+"|"+d.baseSrc+"|"+d.logoSrc);
      return Object.freeze(d);
    }
    function render(snap){
      snap=snap||snapshot(false);
      var W=900,H=1194,BAR=96,cam=snap.mode==="camisa",Ly=LAY[snap.mode];
      var cv=document.createElement("canvas"); cv.width=W; cv.height=H+BAR; var x=cv.getContext("2d");
      var jobs=[load(snap.baseSrc), load("img/sm-mark.png"), snap.logoSrc?load(snap.logoSrc):Promise.resolve(null)];
      var fam=snap.ff.split(",")[0];
      var fl=document.fonts&&document.fonts.load?document.fonts.load((snap.fs==="italic"?"italic ":"")+snap.fw+" 60px "+fam).catch(function(){return null;}):Promise.resolve();
      return Promise.all(jobs.concat([fl])).then(function(r){
        var base=r[0],mark=r[1],logo=r[2], dark=(cam?snap.ck!=="branco":snap.kk!=="branco"), cx=W*.515;
        x.fillStyle="#050914"; x.fillRect(0,0,W,H+BAR); x.drawImage(base,0,0,W,H);
        x.globalCompositeOperation=dark?"source-over":"multiply"; x.textAlign="center"; x.textBaseline="middle";

        function font(px){ return (snap.fs==="italic"?"italic ":"")+snap.fw+" "+px+"px "+snap.ff; }
        function fitW(t,px,maxW){ x.font=font(px); while(x.measureText(t).width>maxW&&px>8){ px*=.95; x.font=font(px); } return px; }
        // nome (vazio não vira especificação na arte)
        var nome=snap.nome.toUpperCase();
        if(nome){ var px=fitW(nome,W*.11,W*.48); x.font=font(px);
          if(snap.sty==="outline"){ x.lineWidth=W*.0045; x.strokeStyle=snap.cor; x.strokeText(nome,cx,H*Ly.n); }
          else if(snap.sty==="grad"){ var g=x.createLinearGradient(0,H*Ly.n-px/2,0,H*Ly.n+px/2); g.addColorStop(.35,snap.cor); g.addColorStop(1,"#3d8bff"); x.fillStyle=g; x.fillText(nome,cx,H*Ly.n); }
          else { x.fillStyle=snap.cor; x.fillText(nome,cx,H*Ly.n); }
          if(snap.line){ x.fillStyle=snap.cor; x.fillRect(cx-W*.27,H*Ly.l,W*.54,W*.0055); }
        }
        // arte
        var ay=H*Ly.a, aw=W*.66, ah=H*Ly.ah, ah0=ah; if(logo){ if(cam){ aw=W*.76; ah=ah*1.22; } else { ay=H*.43; aw=W*.84; ah=ah*1.45; } }
        if(logo){ var lh=ah*(cam?.72:.80), sc=Math.min(aw/logo.width,lh/logo.height); x.drawImage(logo,cx-logo.width*sc/2,ay-ah/2+(lh-logo.height*sc)/2,logo.width*sc,logo.height*sc);
          var tt=snap.arte.toUpperCase(); if(tt){ var pf=fitW(tt,W*.07,aw); x.font=font(pf); x.fillStyle=snap.cor; x.fillText(tt,cx,ay+ah0*.36+(ah-ah0)*.5); } }
        else if(snap.arte) { var t=snap.arte.toUpperCase(), words=t.split(" "), fz=W*.15, lines;
          for(var k=0;k<40;k++){ x.font=font(fz); lines=[]; var cur="";
            words.forEach(function(w2){ var tt=cur?cur+" "+w2:w2; if(x.measureText(tt).width>aw&&cur){ lines.push(cur); cur=w2; } else cur=tt; }); lines.push(cur);
            var wide=Math.max.apply(null,lines.map(function(l){return x.measureText(l).width})); if(wide<=aw&&lines.length*fz*.95<=ah) break; fz*=.94; }
          x.fillStyle=snap.cor; lines.forEach(function(l,i){ x.fillText(l,cx,ay+(i-(lines.length-1)/2)*fz*.95); }); }
        // instagram (vazio é omitido)
        if(snap.ig){ var ig=snap.ig.toUpperCase(), p2=fitW(ig,W*.062,W*.56); x.font=font(p2); x.fillStyle=snap.cor; x.fillText(ig,cx,H*Ly.i); }
        x.globalCompositeOperation="source-over";
        { var mw=W*.045; x.drawImage(mark,cx-mw/2,H*Ly.m-mw*mark.height/mark.width/2,mw,mw*mark.height/mark.width); }
        // marca d'água diagonal (a imagem só serve para o pedido)
        x.save(); x.globalAlpha=1; x.translate(W/2,H/2); x.rotate(-28*Math.PI/180); x.textAlign="center"; x.textBaseline="middle";
        x.font="800 30px 'Saira Condensed',Arial Narrow,sans-serif"; x.lineWidth=1.2;
        for(var wy=-H;wy<H;wy+=140){ for(var wx=-W-((wy/140)%2?210:0);wx<W;wx+=420){ x.strokeStyle="rgba(0,0,0,.3)"; x.fillStyle="rgba(255,255,255,.4)"; x.strokeText("SUBLIMISSION · PRÉVIA",wx,wy); x.fillText("SUBLIMISSION · PRÉVIA",wx,wy); } }
        x.restore();
        // faixa Sublimission
        x.fillStyle="#03050a"; x.fillRect(0,H,W,BAR);
        var mh=BAR*.6, mw2=mh*mark.width/mark.height; x.drawImage(mark,36,H+(BAR-mh)/2,mw2,mh);
        x.textAlign="left"; x.fillStyle="#eef3ff"; x.font="800 34px 'Saira Condensed',Arial Narrow,sans-serif"; x.fillText("SUBLIMISSION",36+mw2+20,H+BAR/2-12);
        x.fillStyle="#63b4ff"; x.font="600 24px Saira,Arial,sans-serif"; x.fillText("@sublimission_ · Rio de Janeiro",36+mw2+20,H+BAR/2+22);
        x.textAlign="right"; x.fillStyle="#9fb0d6"; x.font="700 17px Saira,Arial,sans-serif"; x.fillText("PRÉVIA EXCLUSIVA PARA PEDIDO",W-30,H+BAR/2-10); x.fillText("OUTROS USOS NÃO AUTORIZADOS",W-30,H+BAR/2+16);
        return cv; });
    }
    function blobOf(cv){ return new Promise(function(res){ cv.toBlob(res,"image/png"); }); }
    var MSG="", cache=null, tmr=null;
    function waLink(){
      var d=snapshot(false); MSG=d.msg;
      $("pvWa").href="https://wa.me/5521995851494?text="+encodeURIComponent(MSG+"\n\nVou colar aqui a imagem do visual.");
      $("pvWa").setAttribute("aria-disabled",String(!d.igValid));
    }
    /* envio: snapshot congelado, trava de clique, abort no timeout e fallback na própria página */
    var wa=$("pvWa"), waTxt=wa.innerHTML, sending=false, lastSimKey="", lastSimResult=null;
    function shrink(img,maxW,type,q){
      var sc=Math.min(1,maxW/img.width), c=document.createElement("canvas");
      c.width=Math.round(img.width*sc); c.height=Math.round(img.height*sc);
      var cx2=c.getContext("2d"); if(type==="image/jpeg"){ cx2.fillStyle="#fff"; cx2.fillRect(0,0,c.width,c.height); }
      cx2.drawImage(img,0,0,c.width,c.height); return c.toDataURL(type,q);
    }
    function logoData(snap){
      if(!snap.logoSrc) return Promise.resolve("");
      return load(snap.logoSrc).then(function(img){
        var png=shrink(img,900,"image/png");
        return png.length<1500000?png:shrink(img,900,"image/jpeg",.85);
      }).catch(function(){ return ""; });
    }
    function upload(url,snap){
      var cam=snap.mode==="camisa";
      return Promise.all([render(snap),logoData(snap)]).then(function(rr){
        var d={id:snap.idempotencyKey,idempotencyKey:snap.idempotencyKey,tipo:"Simulador",
          itens:cam?"Camisa de treino personalizada":"Kimono, personalização completa",total:snap.total,aConsultar:"não",
          cor:(cam?snap.cam:snap.kim),tamanho:"",arte:snap.logoSrc?("logo enviada pelo cliente"+(snap.arte?" — "+snap.arte:"")):snap.arte,
          nome:snap.nome,equipe:snap.ig,
          obs:"Fonte: "+snap.fonte+" | Estampa: "+snap.corNome+" | Linha: "+(snap.line&&snap.nome?"sim":"não")+" | Símbolo: sim",
          mensagem:snap.msg,imagem:shrink(rr[0],720,"image/jpeg",.82)};
        if(rr[1]) d.logo=rr[1];
        var ctrl=("AbortController" in window)?new AbortController():null;
        var timer=ctrl?setTimeout(function(){ ctrl.abort(); },15000):null;
        var opts={method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)};
        if(ctrl) opts.signal=ctrl.signal;
        return fetch(url,opts).then(function(r){
          if(timer) clearTimeout(timer);
          if(!r.ok) throw new Error("falha");
          return r.json();
        }).then(function(r){
          if(!r||!r.ok||!r.link) throw new Error("falha");
          return {id:snap.idempotencyKey,link:r.link,logo:r.logo||""};
        }).catch(function(err){ if(timer) clearTimeout(timer); throw err; });
      });
    }
    function setSending(on){
      sending=on;
      wa.classList.toggle("busy",on);
      wa.setAttribute("aria-disabled",String(on));
      if(on) wa.textContent="Enviando a sua arte…"; else wa.innerHTML=waTxt;
      document.querySelectorAll("#pvF input,#pvF button,#pvF select,#pvF textarea").forEach(function(el){ el.disabled=on; });
      var add=$("pvAdd"); if(add) add.setAttribute("aria-disabled",String(on));
    }
    function sendStatus(msg){ var el=$("pvSendStatus"); if(el){ el.textContent=msg||""; el.hidden=!msg; } }
    wa.addEventListener("click",function(e){
      e.preventDefault();
      if(sending) return;
      var ig=igState();
      if(!ig.valid){ sendStatus("Confira o Instagram ou apague o campo para enviar sem @."); $("pvIg").focus(); return; }
      var snap=snapshot(true), cp=$("pvCp"), fallback=$("pvFallback"), fallbackLink=$("pvFallbackLink");
      cp.hidden=true; if(fallback) fallback.hidden=true; sendStatus("");
      if(window.smTrack) smTrack("simulador_whatsapp",{modo:snap.mode,etapa:"clique",currency:"BRL",value:snap.total,
        items:[{item_id:snap.mode==="camisa"?"camisa-simulador":"completa",item_name:snap.mode==="camisa"?"Camisa de treino personalizada":"Personalização completa",price:snap.total,quantity:1}]});
      var w=window.open("about:blank","_blank");
      try{ if(w) w.document.write('<meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#050914;color:#eef3ff;display:grid;place-items:center;min-height:90vh;text-align:center;padding:24px"><p>Enviando a sua arte…<br><small>aguarde, o WhatsApp abre em seguida</small></p></body>'); }catch(_){}
      setSending(true);
      function go(txt,confirmed){
        var u="https://wa.me/5521995851494?text="+encodeURIComponent(txt);
        if(w&&!w.closed){
          w.location.href=u;
          if(window.smTrack) smTrack("simulador_whatsapp_abertura",{modo:snap.mode,etapa:"abertura",currency:"BRL",value:snap.total,registro_confirmado:!!confirmed});
          sendStatus(confirmed?"Arte registrada. Abrimos o WhatsApp em outra aba.":"Não conseguimos confirmar o registro automático. Abrimos o WhatsApp em outra aba; cole a imagem da arte na conversa.");
        }else{
          if(fallback&&fallbackLink){ fallbackLink.href=u; fallback.hidden=false; fallbackLink.focus(); }
          sendStatus(confirmed?"Arte registrada, mas o WhatsApp não abriu automaticamente. Use o link abaixo.":"Não conseguimos confirmar o registro automático nem abrir o WhatsApp. Use o link abaixo e cole a imagem da arte na conversa.");
        }
      }
      function copyArt(){
        try{
          if(navigator.clipboard&&window.ClipboardItem){
            return navigator.clipboard.write([new ClipboardItem({"image/png":render(snap).then(blobOf)})])
              .then(function(){ cp.hidden=false; }).catch(function(){});
          }
        }catch(_){}
        return Promise.resolve();
      }
      var url=(window.SM&&SM.sheetUrl)||"";
      var done=function(){ setSending(false); };
      if(!url){
        copyArt().then(function(){ go(snap.msg+"\n\nVou colar aqui a imagem do visual.",false); }).then(done,done);
        return;
      }
      if(lastSimResult&&lastSimKey===snap.idempotencyKey){
        go(snap.msg+"\n\n*Pedido:* "+lastSimResult.id+"\n*Imagem da arte:* "+lastSimResult.link+(lastSimResult.logo?"\n*Logo do cliente:* "+lastSimResult.logo:""),true);
        done(); return;
      }
      upload(url,snap).then(function(r){
        lastSimKey=snap.idempotencyKey; lastSimResult=r;
        go(snap.msg+"\n\n*Pedido:* "+r.id+"\n*Imagem da arte:* "+r.link+(r.logo?"\n*Logo do cliente:* "+r.logo:""),true);
      }).catch(function(){
        return copyArt().then(function(){ go(snap.msg+"\n\nVou colar aqui a imagem do visual.",false); });
      }).then(done,done);
    });
    /* proteção: sem salvar/arrastar a prévia; a imagem copiada sempre leva marca d'água */
    var pw=document.querySelector(".pv-wrap");
    ["contextmenu","dragstart","selectstart"].forEach(function(ev){ pw.addEventListener(ev,function(e){ e.preventDefault(); }); });
    document.querySelectorAll(".pv-wrap img").forEach(function(im){ im.setAttribute("draggable","false"); });
    /* celular: compartilhar imagem + texto juntos (folha de compartilhamento do aparelho) */

    window.addEventListener("resize",up);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(up);
    up();
  })();
  // pedido para equipes
  (function(){
    var f=$("ef"); if(!f) return;
    var sendingTeam=false,lastTeamKey="";
    function money2(n){ return "R$ "+n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}); }
    function needCor(){ return ["evento","camisa"].indexOf($("eProd").value)<0; }
    function q(){ var v=parseInt($("eQtd").value,10); return isNaN(v)||v<1?1:Math.min(999,v); }
    function today(){ var d=new Date(),m=String(d.getMonth()+1).padStart(2,"0"),day=String(d.getDate()).padStart(2,"0"); return d.getFullYear()+"-"+m+"-"+day; }
    if($("eData")) $("eData").min=today();
    function pricing(){
      var o=$("eProd").options[$("eProd").selectedIndex], p=parseFloat(o.getAttribute("data-p"));
      var social=!!($("eSocial")&&$("eSocial").checked), socialApplied=social&&$("eProd").value==="completa"&&q()>=10;
      if(socialApplied) p=130;
      return {opt:o,unit:isNaN(p)?null:p,social:social,socialApplied:socialApplied};
    }
    function msg(){
      var pr=pricing(), o=pr.opt, arte=f.querySelector('input[name="eArte"]:checked'), x=+(arte.getAttribute("data-x")||0);
      var tot=pr.unit===null?null:pr.unit*q()+x;
      var l=["Olá, Sublimission! Quero um orçamento para equipe/academia:","","Equipe: "+$("eEq").value.trim(),"Responsável: "+$("eRe").value.trim(),"Produto: "+o.textContent.replace(/ \(.*\)$/,""),"Quantidade: "+q()];
      if(needCor()) l.push("Cor do kimono: "+$("eCor").value);
      if(pr.social) l.push("Projeto social: "+(pr.socialApplied?"sim — personalização completa por R$ 130,00 a partir de 10 kimonos":"sim — confirmar preço melhor no WhatsApp"));
      if(q()>=10&&!pr.socialApplied) l.push("Desconto de equipe: a partir de 10 peças, confirmar no WhatsApp");
      l.push("Arte: "+arte.value);
      if($("eData").value){ var d=$("eData").value.split("-"); l.push("Data desejada: "+d[2]+"/"+d[1]+"/"+d[0]); }
      if(tot!==null) l.push("Estimativa: "+money2(tot)+" + frete");
      if($("eLista").value.trim()) l.push("","Nomes e tamanhos:",$("eLista").value.trim());
      if($("eObs").value.trim()) l.push("","Observações: "+$("eObs").value.trim());
      return {t:l.join("\n"),tot:tot,opt:o,x:x,unit:pr.unit,social:pr.social,socialApplied:pr.socialApplied};
    }
    function validDate(){ return !$("eData").value||$("eData").value>=today(); }
    function r(){
      var m=msg();
      $("eSProd").textContent=m.opt.textContent.replace(/ \(.*\)$/,""); $("eSQtd").textContent=q(); $("eSVet").hidden=!m.x;
      $("eTot").textContent=m.tot===null?"Sob consulta":money2(m.tot);
      $("eNote").textContent=m.tot===null?"Valor combinado no WhatsApp.":
        (m.socialApplied?"+ frete. Preço melhor de projeto social aplicado: R$ 130,00 por kimono.":
        (q()>=10?"+ frete. Desconto de equipe a partir de 10 peças confirmado no WhatsApp.":
        "+ frete. Desconto de equipe a partir de 10 peças confirmado no WhatsApp."));
      $("eCorW").hidden=!needCor();
      var ok=$("eEq").value.trim()&&$("eRe").value.trim()&&(!needCor()||$("eCor").value)&&validDate(), s=$("eSend");
      $("eHint").hidden=!!ok;
      $("eHint").textContent=!validDate()?"Escolha uma data de hoje em diante.":"Preencha equipe, responsável e a cor do kimono para enviar.";
      if(ok&&!sendingTeam){ s.removeAttribute("aria-disabled"); s.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m.t); }
      else { s.setAttribute("aria-disabled","true"); if(!sendingTeam) s.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Olá, Sublimission! Quero um orçamento para equipe/academia."); }
    }
    function changed(){ sendingTeam=false; lastTeamKey=""; r(); }
    f.addEventListener("input",changed); f.addEventListener("change",changed);
    $("eQtd").addEventListener("blur",function(){ $("eQtd").value=q(); r(); });
    $("eMenos").addEventListener("click",function(){ $("eQtd").value=Math.max(1,q()-1); changed(); });
    $("eMais").addEventListener("click",function(){ $("eQtd").value=Math.min(999,q()+1); changed(); });
    $("eSend").addEventListener("click",function(e){
      if(this.getAttribute("aria-disabled")==="true"||sendingTeam){ e.preventDefault(); return; }
      var m=msg(), arte=f.querySelector('input[name="eArte"]:checked');
      var key="EQ-"+hashKey(m.t);
      if(key===lastTeamKey){ return; }
      lastTeamKey=key; sendingTeam=true; this.setAttribute("aria-disabled","true");
      logOrder({id:key,idempotencyKey:key,tipo:"Equipe",itens:m.opt.textContent+" x"+q(),total:m.tot===null?"":m.tot,aConsultar:m.tot===null?"sim":"não",
        cor:needCor()?$("eCor").value:"",tamanho:"",arte:arte.value,nome:$("eRe").value.trim(),equipe:$("eEq").value.trim(),
        obs:($("eData").value?"Data desejada: "+$("eData").value+". ":"")+($("eLista").value.trim()?"Lista: "+$("eLista").value.trim()+". ":"")+$("eObs").value.trim(),mensagem:m.t});
      if(window.smTrack) smTrack("orcamento_equipe",{etapa:"clique",currency:"BRL",value:m.tot||0,quantity:q(),
        items:[{item_id:$("eProd").value,item_name:m.opt.textContent.replace(/ \(.*\)$/,""),price:m.unit||0,quantity:q()}]});
      var btn=this; setTimeout(function(){ sendingTeam=false; r(); },3000);
    });
    f.addEventListener("submit",function(e){ e.preventDefault(); });
    r();
  })();
  // flutuantes não cobrem formulário/FAQ/fotos/carrinho no mobile
  (function(){
    if(!("IntersectionObserver" in window)) return;
    var targets=document.querySelectorAll(".pv-f,.faq,.gal,.cli-g,#v-cart .cs,#v-prod .buy");
    if(!targets.length) return;
    var visible=new Set();
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
      document.body.classList.toggle("floaters-quiet",visible.size>0);
    },{threshold:.12});
    targets.forEach(function(t){ io.observe(t); });
  })();
  // revelar ao rolar
  (function(){
    var sel=".sec-head,.pv-stage,.eqf,.eqs,.prod,.combo,.svc>a,.step,.inf,.diff,.gal>figure,.qa,.care,.fgrid>div";
    var els=[].slice.call(document.querySelectorAll(sel));
    if(!("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var io=new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }); },{threshold:.08});
    els.forEach(function(el){ el.classList.add("rvl"); io.observe(el); });
    setTimeout(function(){ els.forEach(function(el){ el.classList.add("in"); }); },6000);
  })();

})();

/* atalho para o simulador: aparece depois de rolar e some quando o simulador está na tela */
(function(){var f=document.getElementById("simFab"),s=document.getElementById("previa");if(!f||!s)return;var vis=false;
function upd(){ f.hidden=!(window.scrollY>600&&!vis); }
if("IntersectionObserver" in window) new IntersectionObserver(function(es){ vis=es[0].isIntersecting; upd(); },{threshold:.08}).observe(s);
window.addEventListener("scroll",upd,{passive:true}); upd();})();
