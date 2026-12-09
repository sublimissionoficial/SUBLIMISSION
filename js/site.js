/* Sublimission - script comum das páginas */
var WHATSAPP = (window.SM && SM.whatsapp) || "5521995851494";
var SHEET_URL = (window.SM && SM.sheetUrl) || "";
var IG_USER = "sublimission_";
(function(){
  var $ = function(id){return document.getElementById(id)};
  function logOrder(d){
    if(!SHEET_URL) return;
    try{ d.id="P"+Date.now().toString(36).toUpperCase(); d.pagina=location.href.split("#")[0];
      fetch(SHEET_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}).catch(function(){}); }catch(_){}
  }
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
  function cartCount(){ try{ var s=JSON.parse(localStorage.getItem("sm-loja-cart")||"[]"); return Array.isArray(s)?s.reduce(function(n,l){return n+(l.qty|0);},0):0; }catch(_){ return 0; } }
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
  }
  // galeria Uchiha
  document.querySelectorAll(".th").forEach(function(b){ b.addEventListener("click",function(){
    var m=$("uMain"); if(!m) return; m.src=b.getAttribute("data-src"); m.alt=b.getAttribute("data-alt");
    document.querySelectorAll(".th").forEach(function(o){ o.classList.toggle("on",o===b); }); }); });
  // tabela de medidas
  var modal=$("modal");
  if(modal&&$("sizeBtn")){
    $("sizeBtn").addEventListener("click",function(){ modal.hidden=false; $("mclose").focus(); });
    function closeM(){ modal.hidden=true; }
    $("mclose").addEventListener("click",closeM);
    modal.addEventListener("click",function(e){ if(e.target===modal) closeM(); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeM(); });
  }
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
    function fillSum(cam){ $("sP").textContent=cam?"Camisa de treino":"Kimono"; $("sC").textContent=cam?S.cam:S.kim; $("sF").textContent=S.fonte; $("sS").textContent=S.estilo; $("sV").textContent=cam?"R$ 100,00":"R$ 170,00"; }
    function up(){
      var cam=S.mode==="camisa"; waLink(); fillSum(cam);
      N.textContent=($("pvNome").value.trim()||"NOME").toUpperCase();
      At.textContent=($("pvArte").value.trim()||"SUA ARTE AQUI").toUpperCase();
      var ig=$("pvIg").value.trim()||"@seuinstagram"; if(ig.charAt(0)!=="@") ig="@"+ig; I.textContent=ig.toUpperCase();
      st.style.setProperty("--pc",S.cor);
      st.setAttribute("data-m",S.mode);
      N.className="pv-t pv-n"+(S.sty==="solid"?"":" s-"+S.sty);
      L.hidden=!$("pvLine").checked; M.hidden=false;
      N.style.fontSize=""; I.style.fontSize=""; A.style.fontSize="";
      var w=st.clientWidth; if(!w) return;
      N.style.fontSize=(w*.11)+"px"; I.style.fontSize=(w*.062)+"px";
      fit(N,52,0,11); fit(I,62,0,6.2);
      if(Ai.hidden){ A.style.fontSize=(w*.15)+"px"; var f=w*.15,n=0,ah=cam?.28:.27; while(n++<40&&f>6&&(At.scrollWidth>w*.66+1||At.offsetHeight>w*ah*1.19)){ f*=.94; A.style.fontSize=f+"px"; } }
    }
    ["pvNome","pvArte","pvIg"].forEach(function(id){ $(id).addEventListener("input",up); });
    ["pvLine"].forEach(function(id){ $(id).addEventListener("change",up); });
    function radios(sel,fn){ document.querySelectorAll(sel).forEach(function(b){ b.addEventListener("click",function(){
      document.querySelectorAll(sel).forEach(function(o){ o.setAttribute("aria-checked", String(o===b)); }); fn(b); up(); }); }); }
    function autoCor(dark){ var sw=document.querySelectorAll(".sw");
      if(dark&&S.cor==="#0b0b0b"){ sw.forEach(function(o){ if(o.getAttribute("data-n")==="Branco") o.click(); }); }
      if(!dark&&S.cor==="#f4f4f4"){ sw.forEach(function(o){ if(o.getAttribute("data-n")==="Preto") o.click(); }); } }
    function applyBase(){
      if(S.mode==="kimono"){ K.src=S.kk==="branco"?"img/kimono-limpo.jpg":"img/kimono-"+S.kk+".jpg"; st.setAttribute("data-k",S.kk); autoCor(S.kk!=="branco"); }
      else { K.src=shirtUri(S.ccol); st.setAttribute("data-k",S.ck==="branco"?"branco":"preto"); autoCor(S.ck!=="branco"); }
    }
    radios(".kc2",function(b){ S.kim=b.getAttribute("data-n"); S.kk=b.getAttribute("data-k"); applyBase(); });
    radios(".cc2",function(b){ S.cam=b.getAttribute("data-n"); S.ck=b.getAttribute("data-k"); S.ccol=b.getAttribute("data-col"); applyBase(); });
    radios(".sw",function(b){ S.cor=b.getAttribute("data-c"); S.corNome=b.getAttribute("data-n"); });
    radios(".stl",function(b){ S.sty=b.getAttribute("data-s"); S.estilo=b.textContent; });
    radios(".fo",function(b){ S.fonte=b.textContent; S.ff=b.getAttribute("data-ff"); S.fs=b.getAttribute("data-fs"); S.fw=b.getAttribute("data-fw");
      st.style.setProperty("--pf",S.ff); st.style.setProperty("--pi",S.fs); st.style.setProperty("--pw",S.fw);
      if(document.fonts&&document.fonts.load){ document.fonts.load(S.fw+" 40px "+S.ff.split(",")[0]).then(up); } });
    document.querySelectorAll(".md").forEach(function(b){ b.addEventListener("click",function(){
      S.mode=b.getAttribute("data-m"); var cam=S.mode==="camisa";
      document.querySelectorAll(".md").forEach(function(o){ var on=o===b; o.classList.toggle("on",on); o.setAttribute("aria-selected",String(on)); });
      $("pvKim").hidden=cam; $("pvCam").hidden=!cam;
      $("pvAdd").setAttribute("href",cam?"loja.html#/camisas":"loja.html#/produto/completa");
      $("pvPr").textContent=cam?"Camisa personalizada: R$ 100,00 + frete.":"Personalização completa: R$ 170,00 + frete.";
      K.alt=cam?"Prévia da camisa de treino, vista das costas":"Prévia do kimono, vista das costas";
      applyBase(); up(); }); });
    $("pvFile").addEventListener("change",function(){ var f=this.files&&this.files[0]; if(!f||!/^image\//.test(f.type)) return;
      var r=new FileReader(); r.onload=function(){ Ai.src=r.result; Ai.hidden=false; At.hidden=false; $("pvRm").hidden=false; up(); }; r.readAsDataURL(f); });
    $("pvRm").addEventListener("click",function(){ Ai.hidden=true; Ai.removeAttribute("src"); At.hidden=false; $("pvRm").hidden=true; $("pvFile").value=""; up(); });
    $("pvAdd").addEventListener("click",function(){
      var n=$("pvNome").value.trim(), a=$("pvArte").value.trim(), g=$("pvIg").value.trim();
      try{ localStorage.setItem("sm-previa",JSON.stringify({nome:n,arte:a,ig:g,cor:S.corNome,kimono:S.mode==="kimono"?S.kim:"",fonte:S.fonte,estilo:S.estilo})); }catch(_){}
      if(window.smTrack) smTrack("simulador_pedir",{modo:S.mode});
    });
    /* ---- imagem da arte (copiada para colar no WhatsApp) ---- */
    function load(src){ return new Promise(function(res,rej){ var i=new Image(); i.onload=function(){res(i)}; i.onerror=rej; i.src=src; }); }
    function render(){
      var W=900,H=1194,BAR=96,cam=S.mode==="camisa",Ly=LAY[S.mode];
      var cv=document.createElement("canvas"); cv.width=W; cv.height=H+BAR; var x=cv.getContext("2d");
      var jobs=[load(K.src), load("img/sm-mark.png"), Ai.hidden?Promise.resolve(null):load(Ai.src)];
      var fam=S.ff.split(",")[0];
      var fl=document.fonts&&document.fonts.load?document.fonts.load(S.fw+" 60px "+fam):Promise.resolve();
      return Promise.all(jobs.concat([fl])).then(function(r){
        var base=r[0],mark=r[1],logo=r[2], dark=(cam?S.ck!=="branco":S.kk!=="branco"), cx=W*.515;
        x.fillStyle="#050914"; x.fillRect(0,0,W,H+BAR); x.drawImage(base,0,0,W,H);
        x.globalCompositeOperation=dark?"source-over":"multiply"; x.textAlign="center"; x.textBaseline="middle";
        var txt=(S.sty==="solid"?"":"");
        function font(px){ return (S.fs==="italic"?"italic ":"")+S.fw+" "+px+"px "+S.ff; }
        function fitW(t,px,maxW){ x.font=font(px); while(x.measureText(t).width>maxW&&px>8){ px*=.95; x.font=font(px); } return px; }
        // nome
        var nome=N.textContent, px=fitW(nome,W*.11,W*.52); x.font=font(px);
        if(S.sty==="outline"){ x.lineWidth=W*.0045; x.strokeStyle=S.cor; x.strokeText(nome,cx,H*Ly.n); }
        else if(S.sty==="grad"){ var g=x.createLinearGradient(0,H*Ly.n-px/2,0,H*Ly.n+px/2); g.addColorStop(.35,S.cor); g.addColorStop(1,"#3d8bff"); x.fillStyle=g; x.fillText(nome,cx,H*Ly.n); }
        else { x.fillStyle=S.cor; x.fillText(nome,cx,H*Ly.n); }
        if(!L.hidden){ x.fillStyle=S.cor; x.fillRect(cx-W*.27,H*Ly.l,W*.54,W*.0055); }
        // arte
        var ay=H*Ly.a, aw=W*.66, ah=H*Ly.ah;
        if(logo){ var lh=ah*.72, sc=Math.min(aw/logo.width,lh/logo.height); x.drawImage(logo,cx-logo.width*sc/2,ay-ah/2+(lh-logo.height*sc)/2,logo.width*sc,logo.height*sc);
          var tt=At.textContent; if(tt&&tt!=="SUA ARTE AQUI"){ var pf=fitW(tt,W*.07,aw); x.font=font(pf); x.fillStyle=S.cor; x.fillText(tt,cx,ay+ah*.36); } }
        else { var t=At.textContent, words=t.split(" "), fz=W*.15, lines;
          for(var k=0;k<40;k++){ x.font=font(fz); lines=[]; var cur="";
            words.forEach(function(w2){ var tt=cur?cur+" "+w2:w2; if(x.measureText(tt).width>aw&&cur){ lines.push(cur); cur=w2; } else cur=tt; }); lines.push(cur);
            var wide=Math.max.apply(null,lines.map(function(l){return x.measureText(l).width})); if(wide<=aw&&lines.length*fz*.95<=ah) break; fz*=.94; }
          x.fillStyle=S.cor; lines.forEach(function(l,i){ x.fillText(l,cx,ay+(i-(lines.length-1)/2)*fz*.95); }); }
        // instagram
        var ig=I.textContent, p2=fitW(ig,W*.062,W*.62); x.font=font(p2); x.fillStyle=S.cor; x.fillText(ig,cx,H*Ly.i);
        x.globalCompositeOperation="source-over";
        if(!M.hidden){ var mw=W*.045; x.drawImage(mark,cx-mw/2,H*Ly.m-mw*mark.height/mark.width/2,mw,mw*mark.height/mark.width); }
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
      var cam=S.mode==="camisa", n=$("pvNome").value.trim(), a=$("pvArte").value.trim(), g=$("pvIg").value.trim(), logo=!Ai.hidden;
      var L2=["Olá, Sublimission! Montei o meu pedido no simulador do site:","",
        "*Produto:* "+(cam?"Camisa de treino personalizada":"Kimono, personalização completa"),
        "*Cor "+(cam?"da camisa":"do kimono")+":* "+(cam?S.cam:S.kim),
        "*Nome:* "+(n||"(sem nome)"),
        "*Arte/equipe:* "+(a||"(sem texto)")+(logo?" + vou enviar a minha logo":""),
        "*Instagram:* "+(g?(g.charAt(0)==="@"?g:"@"+g):"(sem)"),
        "*Fonte:* "+S.fonte+"  |  *Estilo:* "+S.estilo,
        "*Cor da estampa:* "+S.corNome,
        "*Linha sob o nome:* "+($("pvLine").checked?"sim":"não")+"  |  *Símbolo Sublimission:* "+"sim",
        "*Valor:* "+(cam?"R$ 100,00":"R$ 170,00")+" + frete","","Ciente: a arte da prévia é de uso exclusivo da Sublimission."]; MSG=L2.join("\n");
      $("pvWa").href="https://wa.me/5521995851494?text="+encodeURIComponent(MSG+"\n\nVou colar aqui a imagem do visual.");
    }
    /* envio: guarda a arte no Drive (se o endereço estiver configurado) e coloca o link no texto do WhatsApp */
    var wa=$("pvWa"), waTxt=wa.innerHTML, sending=false;
    function withTimeout(p,ms){ return Promise.race([p,new Promise(function(_,rej){ setTimeout(function(){ rej(new Error("tempo")); },ms); })]); }
    function upload(url){
      var cam=S.mode==="camisa", id="SIM-"+Date.now().toString(36).toUpperCase();
      return render().then(function(cv){
        var d={id:id,tipo:"Simulador",itens:cam?"Camisa de treino personalizada":"Kimono, personalização completa",total:cam?100:170,aConsultar:"não",
          cor:(cam?S.cam:S.kim),tamanho:"",arte:Ai.hidden?$("pvArte").value.trim():"logo enviada pelo cliente",nome:$("pvNome").value.trim(),
          equipe:$("pvIg").value.trim(),obs:"Fonte: "+S.fonte+" | Estilo: "+S.estilo+" | Estampa: "+S.corNome+" | Linha: "+($("pvLine").checked?"sim":"não")+" | Símbolo: "+"sim",
          mensagem:MSG,imagem:cv.toDataURL("image/jpeg",.9)};
        if(!Ai.hidden&&Ai.src&&Ai.src.length<3500000) d.logo=Ai.src;
        return withTimeout(fetch(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}).then(function(r){ return r.json(); }),30000)
          .then(function(r){ if(!r||!r.ok||!r.link) throw new Error("falha"); return {id:id,link:r.link,logo:r.logo||""}; });
      });
    }
    wa.addEventListener("click",function(e){
      var cp=$("pvCp"); cp.hidden=true;
      if(window.smTrack) smTrack("simulador_whatsapp",{modo:S.mode});
      var url=(window.SM&&SM.sheetUrl)||"";
      if(!url){   /* sem Drive configurado: texto + imagem copiada para colar */
        try{ if(navigator.clipboard&&window.ClipboardItem){
          navigator.clipboard.write([new ClipboardItem({"image/png":render().then(blobOf)})]).then(function(){ cp.hidden=false; }).catch(function(){}); } }catch(_){}
        return; }
      e.preventDefault(); if(sending) return; sending=true;
      var w=window.open("about:blank","_blank");   /* abre já no clique, para o navegador não bloquear */
      wa.classList.add("busy"); wa.textContent="Enviando a sua arte…";
      var base="https://wa.me/5521995851494?text=";
      function go(txt){ var u=base+encodeURIComponent(txt); if(w&&!w.closed) w.location.href=u; else window.location.href=u; }
      upload(url).then(function(r){
        go(MSG+"\n\n*Pedido:* "+r.id+"\n*Imagem da arte:* "+r.link+(r.logo?"\n*Logo do cliente:* "+r.logo:""));
      }).catch(function(){
        go(MSG+"\n\nVou colar aqui a imagem do visual.");
        try{ if(navigator.clipboard&&window.ClipboardItem){ navigator.clipboard.write([new ClipboardItem({"image/png":render().then(blobOf)})]).then(function(){ cp.hidden=false; }).catch(function(){}); } }catch(_){}
      }).then(function(){ sending=false; wa.classList.remove("busy"); wa.innerHTML=waTxt; });
    });
    /* proteção: sem salvar/arrastar a prévia; a imagem copiada sempre leva marca d'água */
    var pw=document.querySelector(".pv-wrap");
    ["contextmenu","dragstart","selectstart"].forEach(function(ev){ pw.addEventListener(ev,function(e){ e.preventDefault(); }); });
    document.querySelectorAll(".pv-wrap img").forEach(function(im){ im.setAttribute("draggable","false"); });
    /* celular: compartilhar imagem + texto juntos (folha de compartilhamento do aparelho) */
    var sh=$("pvShare");
    function mkFile(){ return render().then(blobOf).then(function(b){ return new File([b],"pedido-sublimission.png",{type:"image/png"}); }); }
    try{ var t0=new File([new Blob(["x"],{type:"image/png"})],"t.png",{type:"image/png"});
      if(navigator.canShare&&navigator.canShare({files:[t0]})){ sh.hidden=false; $("pvShareHint").hidden=false; } }catch(_){}
    function warm(){ if(sh.hidden) return; clearTimeout(tmr); cache=null; tmr=setTimeout(function(){ mkFile().then(function(f){ cache=f; }).catch(function(){}); },500); }
    sh.addEventListener("click",function(){
      var go=function(f){ navigator.share({files:[f],text:MSG+"\n\nSegue a imagem do visual."}).catch(function(e){ if(e&&e.name!=="AbortError") window.open($("pvWa").href,"_blank"); }); };
      if(window.smTrack) smTrack("simulador_compartilhar",{modo:S.mode});
      if(cache) go(cache); else mkFile().then(go);
    });
    ["input","change","click"].forEach(function(ev){ $("pvF").addEventListener(ev,warm); });
    warm();

    /* sugestões prontas: aplicam fonte, estilo e cor da estampa combinando com a cor da peça */
    document.querySelectorAll(".pre").forEach(function(b){ b.addEventListener("click",function(){
      var dark=(S.mode==="camisa"?S.ck:S.kk)!=="branco", p=b.getAttribute("data-pre");
      var cfg={classico:{f:"bebas",s:"solid",c:dark?"Branco":"Preto"},moderno:{f:"saira",s:"outline",c:dark?"Branco":"Azul"},ousado:{f:"russo",s:"grad",c:dark?"Dourado":"Vermelho"}}[p];
      var pick=function(sel){ var el=document.querySelector(sel); if(el) el.click(); };
      pick('.fo[data-f="'+cfg.f+'"]'); pick('.stl[data-s="'+cfg.s+'"]'); pick('.sw[data-n="'+cfg.c+'"]');
      document.querySelectorAll(".pre").forEach(function(x){ x.classList.toggle("on",x===b); });
    }); });
    document.querySelectorAll(".fo,.stl,.sw").forEach(function(b){ b.addEventListener("click",function(e){ if(e.isTrusted) document.querySelectorAll(".pre").forEach(function(x){ x.classList.remove("on"); }); }); });
    window.addEventListener("resize",up);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(up);
    up();
  })();
  // pedido para equipes
  (function(){
    var f=$("ef"); if(!f) return;
    function money2(n){ return "R$ "+n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}); }
    function needCor(){ return ["evento","camisa"].indexOf($("eProd").value)<0; }
    function q(){ var v=parseInt($("eQtd").value,10); return isNaN(v)||v<1?1:Math.min(999,v); }
    function msg(){
      var o=$("eProd").options[$("eProd").selectedIndex], p=parseFloat(o.getAttribute("data-p")), arte=f.querySelector('input[name="eArte"]:checked'), x=+(arte.getAttribute("data-x")||0);
      var tot=isNaN(p)?null:p*q()+x;
      var l=["Olá, Sublimission! Quero um orçamento para equipe/academia:","","Equipe: "+$("eEq").value.trim(),"Responsável: "+$("eRe").value.trim(),"Produto: "+o.textContent.replace(/ \(.*\)$/,""),"Quantidade: "+q()];
      if(needCor()) l.push("Cor do kimono: "+$("eCor").value);
      l.push("Arte: "+arte.value);
      if($("eData").value){ var d=$("eData").value.split("-"); l.push("Data desejada: "+d[2]+"/"+d[1]+"/"+d[0]); }
      if(tot!==null) l.push("Estimativa: "+money2(tot)+" + frete");
      if($("eLista").value.trim()) l.push("","Nomes e tamanhos:",$("eLista").value.trim());
      if($("eObs").value.trim()) l.push("","Observações: "+$("eObs").value.trim());
      return {t:l.join("\n"),tot:tot,opt:o,x:x};
    }
    function r(){
      var m=msg(); $("eQtd").value=q();
      $("eSProd").textContent=m.opt.textContent.replace(/ \(.*\)$/,""); $("eSQtd").textContent=q(); $("eSVet").hidden=!m.x;
      $("eTot").textContent=m.tot===null?"Sob consulta":money2(m.tot);
      $("eNote").textContent=m.tot===null?"Valor combinado no WhatsApp.":"+ frete. Valor final para equipes combinado no WhatsApp.";
      $("eCorW").hidden=!needCor();
      var ok=$("eEq").value.trim()&&$("eRe").value.trim()&&(!needCor()||$("eCor").value), s=$("eSend");
      $("eHint").hidden=!!ok;
      if(ok){ s.removeAttribute("aria-disabled"); s.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m.t); } else { s.setAttribute("aria-disabled","true"); s.href="#equipes"; }
    }
    f.addEventListener("input",r); f.addEventListener("change",r);
    $("eMenos").addEventListener("click",function(){ $("eQtd").value=Math.max(1,q()-1); r(); });
    $("eMais").addEventListener("click",function(){ $("eQtd").value=Math.min(999,q()+1); r(); });
    $("eSend").addEventListener("click",function(e){ if(this.getAttribute("aria-disabled")==="true"){ e.preventDefault(); return; }
      var m=msg(), arte=f.querySelector('input[name="eArte"]:checked');
      logOrder({tipo:"Equipe",itens:m.opt.textContent+" x"+q(),total:m.tot===null?"":m.tot,aConsultar:m.tot===null?"sim":"não",cor:needCor()?$("eCor").value:"",tamanho:"",arte:arte.value,nome:$("eRe").value.trim(),equipe:$("eEq").value.trim(),obs:($("eData").value?"Data desejada: "+$("eData").value+". ":"")+($("eLista").value.trim()?"Lista: "+$("eLista").value.trim()+". ":"")+$("eObs").value.trim(),mensagem:m.t});
    });
    f.addEventListener("submit",function(e){ e.preventDefault(); });
    r();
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
