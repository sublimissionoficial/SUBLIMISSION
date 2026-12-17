(function(){
  "use strict";
  var C = window.SM, P = C.produtos, KEY = "sm-loja-cart";
  var BY = {}; P.forEach(function(p){ BY[p.id]=p; });
  var $ = function(id){ return document.getElementById(id); };
  var cat = "todos", cart = [], toastT, cartName = "", sentOrderKey = "";

  function esc(t){ var d=document.createElement("div"); d.textContent=t==null?"":t; return d.innerHTML; }
  function escAttr(t){ return esc(t).replace(/"/g,"&quot;"); }
  function cleanStr(v,max){ return typeof v==="string"?v.slice(0,max||300):""; }
  function validLine(l){
    if(!l||!BY[l.pid]||!Number.isInteger(l.qty)||l.qty<1||l.qty>99) return null;
    var arte=["pronta","vetorizar","custom"].indexOf(l.arte)>=0?l.arte:"";
    return {pid:l.pid,tam:cleanStr(l.tam,30),cor:cleanStr(l.cor,60),nome:cleanStr(l.nome,80),arte:arte,obs:cleanStr(l.obs,500),qty:l.qty};
  }
  function money(n){ return "R$ " + n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function price(p){ return p.preco==null ? "Consultar" : money(p.preco); }
  function wa(msg){ return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg); }
  function load(){ try{ var s=JSON.parse(localStorage.getItem(KEY)||"[]"); cart=(Array.isArray(s)?s:[]).map(validLine).filter(Boolean); }catch(_){ cart=[]; } }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(cart)); }catch(_){} }
  function count(){ return cart.reduce(function(n,l){return n+l.qty;},0); }
  function totals(){
    var sub=0, extra=0, consult=false;
    cart.forEach(function(l){ var p=BY[l.pid];
      if(p.preco==null) consult=true; else sub+=p.preco*l.qty;
      if(l.arte==="vetorizar") extra+=C.vetorizacao;
      if(l.arte==="custom") consult=true; });
    return {sub:sub, extra:extra, total:sub+extra, consult:consult};
  }
  function sig(l){ return [l.pid,l.tam,l.cor,l.nome,l.arte,l.obs].join("§"); }
  function toast(m){ $("toastMsg").textContent=m; $("toast").hidden=false; clearTimeout(toastT); toastT=setTimeout(function(){ $("toast").hidden=true; },2800); }
  function ARTES(){ return [["pronta","Já tenho a arte em PNG transparente em alta resolução ou arquivo vetorial","Sem custo"],["vetorizar","Preciso que vocês vetorizem — só tenho foto/print ou logo borrada; redesenhar limpa e nítida pra estampar","+ "+money(C.vetorizacao)],["custom","Quero uma arte customizada","A consultar"]]; }
  var ARTL = {pronta:"Arte pronta (PNG transparente em alta resolução ou arquivo vetorial)",vetorizar:"Vetorizar a arte (+"+money(C.vetorizacao)+")",custom:"Arte customizada (a consultar)"};

  /* ---------- catálogo ---------- */
  function renderTabs(){
    var t=[["todos","Todos"]].concat(C.categorias.map(function(c){return [c.id,c.nome];}));
    $("tabs").innerHTML=t.map(function(x){ return '<button type="button" class="tab" aria-pressed="'+(cat===x[0])+'" data-cat="'+x[0]+'">'+esc(x[1])+'</button>'; }).join("");
  }
  function renderGrid(){
    var list=P.filter(function(p){ return cat==="todos"||p.categoria===cat; });
    $("grid").innerHTML=list.map(function(p,i){
      return '<article class="prod'+(p.destaque?' best':'')+'" data-go="'+p.id+'">'+
        ((p.destaque||p.selo)?'<span class="ribbon">'+esc(p.destaque||p.selo)+'</span>':'')+
        '<a class="stage" href="#/produto/'+p.id+'" aria-label="Ver '+esc(p.nome)+'"><img src="'+p.imagens[0]+'" alt="'+esc(p.nome)+'" width="400" height="500"'+(i>1?' loading="lazy"':'')+' decoding="async"></a>'+
        '<div class="pb"><h3><a href="#/produto/'+p.id+'">'+esc(p.nome)+'</a></h3><p>'+esc(p.resumo)+'</p>'+
        '<div class="row"><span class="price"><small>R$</small>'+(p.preco==null?'Consultar':p.preco.toLocaleString('pt-BR',{minimumFractionDigits:2}))+'<em>+ frete</em></span><a class="btn sm" href="#/produto/'+p.id+'">Pedir</a></div></div></article>';
    }).join("");
  }

  /* ---------- produto ---------- */
  var cur=null, st={};
  function renderProd(id){
    var p=BY[id]; if(!p){ location.hash="#/"; return; }
    cur=p; st={tam:"",cor:"",nome:"",arte:"pronta",obs:"",qty:1,outra:false};
    var o=p.opcoes||{}, h="";
    h+='<nav class="crumbs" aria-label="Navegação"><a href="index.html">Início</a> <span>/</span> <a href="#/">Loja</a> <span>/</span> <b>'+esc(p.nome)+'</b></nav>';
    h+='<div class="pg"><div><div class="gm"><button type="button" class="gmain-btn" aria-label="Ampliar foto de '+escAttr(p.nome)+'"><img id="gmain" data-zoom src="'+escAttr(p.imagens[0])+'" alt="'+escAttr(p.nome)+'"></button></div>';
    if(p.imagens.length>1) h+='<div class="gth">'+p.imagens.map(function(s,i){return '<button type="button" data-img="'+escAttr(s)+'" aria-label="Ver foto '+(i+1)+' de '+escAttr(p.nome)+'" aria-pressed="'+(i===0)+'"'+(i===0?' aria-current="true"':'')+'><img src="'+escAttr(s)+'" alt="" loading="lazy"></button>';}).join("")+'</div>';
    h+='</div><div class="pi"><h1>'+esc(p.nome)+'</h1><div class="price">'+price(p)+'<span class="frete">+ frete</span></div><p class="desc">'+esc(p.descricao)+'</p>';
    if(o.kimono){
      h+='<div class="opt" id="oCor">Cor do seu kimono *<div class="kc-opts" role="radiogroup" aria-label="Cor do seu kimono">'+C.cores.map(function(c){return '<button type="button" class="kc-opt" role="radio" aria-checked="false" data-cor="'+c[0]+'" style="--c:'+c[1]+'"><i></i>'+c[0]+'</button>';}).join("")+'<button type="button" class="kc-opt" role="radio" aria-checked="false" data-cor="__outra" style="--c:#c8a2ff"><i></i>Outra cor</button></div><input id="corOutra" placeholder="Qual a cor do kimono?" hidden></div>';
      h+='<label class="opt" id="oTam" for="tamK">Tamanho do kimono *<select id="tamK"><option value="">Escolha o tamanho</option>'+C.tamanhosKimono.map(function(g){return '<optgroup label="'+g[0]+'">'+g[1].map(function(t){return '<option>'+t+'</option>';}).join("")+'</optgroup>';}).join("")+'<option>Outro (informo no WhatsApp)</option></select></label>';
    }
    if(o.tamanhos){
      h+='<div class="opt" id="oTam">Tamanho *<div class="sizes" role="radiogroup">'+C.tamanhosCamisa.map(function(t){return '<button type="button" role="radio" aria-checked="false" data-tam="'+t+'">'+t+'</button>';}).join("")+'</div><span class="hint">Camisa oversized. Veja a <a href="index.html#treino" style="color:var(--sky);text-decoration:underline">tabela de medidas</a>.</span></div>';
    }
    if(o.nome) h+='<label class="opt" for="pNome">Nome para estampar <span class="hint">opcional</span><input id="pNome" maxlength="40" placeholder="Ex.: RICHARD" autocomplete="off"></label>';
    if(o.arte) h+='<fieldset class="opt" style="border:0;padding:0;margin:0"><legend style="float:none;padding:0;margin-bottom:.5rem;font-size:.95rem;letter-spacing:.12em;color:var(--sky)">Sua arte</legend><div class="arts">'+ARTES().map(function(a,i){return '<label><input type="radio" name="arte" value="'+a[0]+'"'+(i===0?' checked':'')+'><span>'+a[1]+'</span><small>'+a[2]+'</small></label>';}).join("")+'</div><span class="hint">A arte é enviada pelo WhatsApp depois do pedido.</span></fieldset>';
    if(o.obs) h+='<label class="opt" for="pObs">Observações <span class="hint">opcional</span><textarea id="pObs" maxlength="300" placeholder="Algum detalhe do pedido?"></textarea></label>';
    h+='<div class="buy"><p class="extra-line" id="pExtra" hidden></p><div class="qrow"><div class="stepper"><button type="button" id="qm" aria-label="Diminuir">−</button><input id="qty" value="1" inputmode="numeric" aria-label="Quantidade"><button type="button" id="qp" aria-label="Aumentar">+</button></div><div class="sub" id="psub"></div></div>'+
       '<button type="button" class="btn big" id="addBtn">Adicionar ao carrinho</button><a class="btn ghost" href="#/">Continuar comprando</a></div></div></div>';
    h+='<div class="sbar" id="sbar"><div><small>Total</small><b id="psub2"></b></div><button type="button" class="btn" id="addBtn2">Adicionar ao carrinho</button></div>';
    $("prod").innerHTML=h;
    var pvk="";
    try{
      var pv=JSON.parse(localStorage.getItem("sm-previa")||"null");
      if(pv&&typeof pv==="object"){
        var cores=C.cores.map(function(c){return c[0];});
        if(o.kimono&&cores.indexOf(pv.kimono)>=0) pvk=pv.kimono;
        if(o.nome&&$("pNome")&&cleanStr(pv.nome,40)){ $("pNome").value=cleanStr(pv.nome,40); st.nome=$("pNome").value; }
        if(o.arte){
          var escolha=["pronta","vetorizar","custom"].indexOf(pv.arteEscolha)>=0?pv.arteEscolha:"";
          try{ escolha=localStorage.getItem("sm-arte-escolha")||escolha; }catch(_){}
          if(["pronta","vetorizar","custom"].indexOf(escolha)>=0){
            st.arte=escolha;
            document.querySelectorAll('input[name="arte"]').forEach(function(r){ r.checked=r.value===escolha; });
          }
        }
        if(o.obs&&$("pObs")){
          var parts=[];
          if(pv.modo) parts.push("simulador: "+cleanStr(pv.modo,20));
          if(pv.fonte) parts.push("fonte "+cleanStr(pv.fonte,40));
          if(pv.estilo) parts.push("estilo "+cleanStr(pv.estilo,40));
          if(pv.cor) parts.push("cor da estampa "+cleanStr(pv.cor,40));
          if(pv.arte) parts.push('arte "'+cleanStr(pv.arte,80)+'"');
          if(pv.ig) parts.push("Instagram "+cleanStr(pv.ig,40));
          if(pv.logo) parts.push("logo usada na prévia — reenviar o arquivo no WhatsApp");
          if(parts.length){ var ob="Visual da prévia: "+parts.join(", "); $("pObs").value=ob.slice(0,300); st.obs=$("pObs").value; }
        }
      }
    }catch(_){}
    if(pvk&&o.kimono){
      document.querySelectorAll("[data-cor]").forEach(function(chip){ if(chip.getAttribute("data-cor")===pvk) chip.click(); });
    }
    sub();
  }
  function sub(){ var el=$("psub"); if(!el||!cur) return; var e=(cur.opcoes.arte&&st.arte==="vetorizar")?C.vetorizacao:0;
    var tx=cur.preco==null?"Sob consulta":money(cur.preco*st.qty+e); el.textContent=tx;
    var e2=$("psub2"); if(e2) e2.textContent=tx;
    var ex=$("pExtra"); if(ex){ ex.hidden=!e; ex.textContent=e?("Inclui vetorização da arte: "+money(e)):""; }
  }
  function clearNeed(id,errorId){ var e=$(id); if(e) e.classList.remove("need"); var er=$(errorId); if(er){ er.hidden=true; er.textContent=""; } }
  function need(id,msg,errorId){
    var e=$(id);
    if(e){ e.classList.remove("need"); void e.offsetWidth; e.classList.add("need"); e.scrollIntoView({block:"center",behavior:"smooth"}); }
    var er=$(errorId); if(er){ er.textContent=msg; er.hidden=false; }
    toast(msg);
  }
  function addCurrent(){
    var o=cur.opcoes||{};
    if(o.kimono){ if(!st.cor) return need("oCor","Escolha a cor do kimono","corError"); if(!st.tam) return need("oTam","Escolha o tamanho do kimono","tamError"); }
    if(o.tamanhos && !st.tam) return need("oTam","Escolha o tamanho","tamError");
    var l={pid:cur.id,tam:st.tam,cor:st.cor,nome:st.nome.trim(),arte:o.arte?st.arte:"",obs:st.obs.trim(),qty:st.qty};
    var f=cart.filter(function(x){return sig(x)===sig(l);})[0];
    if(f) f.qty=Math.min(99,f.qty+l.qty); else cart.push(l);
    save(); sentOrderKey=""; badge(); toast("Adicionado ao carrinho");
    if(window.smTrack) smTrack("adicionar_carrinho",{currency:"BRL",value:(cur.preco||0)*l.qty+(l.arte==="vetorizar"?C.vetorizacao:0),
      items:[{item_id:cur.id,item_name:cur.nome,price:cur.preco||0,quantity:l.qty}]});
    document.querySelectorAll(".cartlink").forEach(function(c){ c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); });
    ["addBtn","addBtn2"].forEach(function(id){ var b=$(id); if(!b) return; var t=b.getAttribute("data-t")||b.textContent;
      b.setAttribute("data-t",t); b.innerHTML='<span class="spin" aria-hidden="true"></span>Adicionando';
      setTimeout(function(){ b.textContent="Adicionado ✓"; b.classList.add("added"); },450);
      setTimeout(function(){ b.textContent=t; b.classList.remove("added"); },1800); });
  }

  /* ---------- carrinho ---------- */
  function det(l){
    var d=[]; if(l.cor) d.push("Cor do kimono: <b>"+esc(l.cor)+"</b>");
    if(l.tam) d.push("Tamanho: <b>"+esc(l.tam)+"</b>");
    if(l.nome) d.push("Nome: <b>"+esc(l.nome)+"</b>");
    if(l.arte) d.push("Arte: <b>"+esc(ARTL[l.arte]||"")+"</b>");
    if(l.obs) d.push("Obs.: "+esc(l.obs));
    return d.join("<br>");
  }
  function build(){
    var t=totals(), nome=cartName||"";
    var l=["Olá, Sublimission! Quero fazer um pedido pela loja:",""];
    cart.forEach(function(x){
      var p=BY[x.pid], d=[];
      if(x.cor) d.push("cor "+x.cor);
      if(x.tam) d.push("tam. "+x.tam);
      if(x.nome) d.push("nome "+x.nome);
      if(x.arte&&x.arte!=="vetorizar") d.push(ARTL[x.arte]);
      if(x.obs) d.push("obs: "+x.obs);
      l.push("• "+x.qty+"x "+p.nome+" — "+(p.preco==null?"a consultar":money(p.preco*x.qty))+(d.length?"\n   ("+d.join(", ")+")":""));
      if(x.arte==="vetorizar") l.push("• Vetorização da arte ("+p.nome+"): "+money(C.vetorizacao));
    });
    l.push("");
    if(t.extra) l.push("Vetorização total: "+money(t.extra));
    l.push("Total estimado: "+money(t.total)+" + frete"+(t.consult?" (itens a consultar não incluídos)":""));
    if(nome.trim()) l.push("Nome: "+nome.trim());
    return l.join("\n");
  }
  function renderCart(focusSel){
    var el=$("cart");
    var active=document.activeElement;
    if(!focusSel&&active&&el.contains(active)){
      if(active.id==="cNome") focusSel="#cNome";
      else if(active.hasAttribute("data-inc")) focusSel='[data-inc="'+active.getAttribute("data-inc")+'"]';
      else if(active.hasAttribute("data-dec")) focusSel='[data-dec="'+active.getAttribute("data-dec")+'"]';
      else if(active.hasAttribute("data-rm")) focusSel='[data-rm="'+active.getAttribute("data-rm")+'"]';
    }
    var oldName=$("cNome"); if(oldName) cartName=oldName.value;
    if(!cart.length){
      el.innerHTML='<div class="cempty"><p>Seu carrinho está vazio.</p><a class="btn" href="#/">Ver produtos</a></div>';
      el.style.display="block";
      return;
    }
    el.style.display="";
    var t=totals();
    var lines=cart.map(function(l,i){
      var p=BY[l.pid];
      return '<li class="ci"><img src="'+escAttr(p.imagens[0])+'" alt="" loading="lazy"><div><h3>'+esc(p.nome)+'</h3><div class="det">'+det(l)+'</div></div><div class="pr">'+(p.preco==null?"Consultar":money(p.preco*l.qty))+(l.arte==="vetorizar"?'<small class="pr-extra">+ vetorização '+money(C.vetorizacao)+'</small>':'')+'</div>'+
        '<div class="ctl"><button type="button" data-dec="'+i+'" aria-label="Diminuir quantidade de '+escAttr(p.nome)+'">−</button><span aria-label="Quantidade">'+l.qty+'</span><button type="button" data-inc="'+i+'" aria-label="Aumentar quantidade de '+escAttr(p.nome)+'">+</button><button type="button" class="rm" data-rm="'+i+'" aria-label="Remover '+escAttr(p.nome)+' do carrinho">remover</button></div></li>';
    }).join("");
    el.innerHTML='<div><div class="cl-head"><p>'+count()+(count()===1?' item':' itens')+'</p><button type="button" class="btn ghost danger" id="clr2">Limpar carrinho</button></div><ul class="cl">'+lines+'</ul></div><aside class="cs"><h2 style="font-size:1.8rem">Resumo</h2><dl><div><dt>Subtotal</dt><dd>'+money(t.sub)+'</dd></div>'+
      (t.extra?'<div><dt>Vetorização</dt><dd>'+money(t.extra)+'</dd></div>':'')+'<div><dt>Frete</dt><dd>A combinar</dd></div></dl>'+
      '<div class="tot"><span>Total</span><strong>'+money(t.total)+'</strong></div>'+(t.consult?'<p class="note">Há item a consultar, que não entra no total.</p>':'')+
      '<label>Seu nome <input id="cNome" autocomplete="name" placeholder="Como podemos te chamar?" value="'+escAttr(cartName)+'"></label>'+
      '<a class="btn big" id="send" target="_blank" rel="noopener" href="'+escAttr(wa(build()))+'">Finalizar no WhatsApp</a><a class="btn ghost" href="#/">Continuar comprando</a><p class="note">O valor final e o frete são confirmados na conversa. Pix, cartão ou dinheiro.</p></aside>';
    if(focusSel){
      var target=el.querySelector(focusSel);
      if(!target&&focusSel.indexOf("data-rm")>=0) target=el.querySelector("[data-rm]")||$("clr2");
      if(target) target.focus();
    }
  }
  function orderKey(){
    var txt=build();
    return "LOJA-"+(window.smHashKey?window.smHashKey(txt):String(txt.length));
  }
  function logOrder(key){
    if(!C.sheetUrl||sentOrderKey===key) return false;
    sentOrderKey=key;
    try{
      var t=totals();
      fetch(C.sheetUrl,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},
        body:JSON.stringify({id:key,idempotencyKey:key,pagina:"loja",tipo:"Loja",
          itens:cart.map(function(x){return x.qty+"x "+BY[x.pid].nome+(x.arte==="vetorizar"?" + vetorização":"");}).join(" | "),
          total:t.total,aConsultar:t.consult?"sim":"não",
          cor:cart.map(function(x){return x.cor;}).filter(Boolean).join(", "),
          tamanho:cart.map(function(x){return x.tam;}).filter(Boolean).join(", "),
          arte:cart.map(function(x){return x.arte?ARTL[x.arte]:"";}).filter(Boolean).join(", "),
          nome:cartName||"",equipe:"",obs:"",mensagem:build()})}).catch(function(){});
      return true;
    }catch(_){ return false; }
  }

  /* ---------- chrome ---------- */
  function badge(){
    var n=count();
    document.querySelectorAll(".cartlink .cnt").forEach(function(c){ c.hidden=!n; c.textContent=n; });
    var f=$("fab");
    if(f) f.classList.toggle("show",n>0&&!/(carrinho|produto)/.test(location.hash));
  }
  var firstRoute=true;
  function route(){
    var h=location.hash||"#/", m=h.match(/^#\/produto\/([\w-]+)/), mc=h.match(/^#\/(kimonos|camisas|avulsos)$/);
    if(mc) cat=mc[1];
    else if(h==="#/"||h==="#"||h==="") cat="todos";
    ["v-cat","v-prod","v-cart"].forEach(function(v){ $(v).hidden=true; });
    if(m){ $("v-prod").hidden=false; renderProd(m[1]); document.title=(BY[m[1]]?BY[m[1]].nome+" | ":"")+"Loja Sublimission"; }
    else if(/^#\/carrinho/.test(h)){ $("v-cart").hidden=false; renderCart(); document.title="Carrinho | Loja Sublimission"; }
    else { $("v-cat").hidden=false; renderTabs(); renderGrid(); document.title="Loja Sublimission | Kimonos e camisas personalizados"; }
    document.body.classList.toggle("onprod",!!m);
    document.body.classList.toggle("oncart",/^#\/carrinho/.test(h));
    badge();
    window.scrollTo(0,0);
    if(!firstRoute){
      var view=m?$("v-prod"):(/^#\/carrinho/.test(h)?$("v-cart"):$("v-cat"));
      var heading=view?view.querySelector("h1,h2"):null;
      if(heading){ heading.setAttribute("tabindex","-1"); heading.focus({preventScroll:true}); }
    }
    firstRoute=false;
  }
  document.addEventListener("click",function(e){
    var t=e.target, b;
    if((b=t.closest("[data-cat]"))){
      var next=b.getAttribute("data-cat");
      var targetHash=next==="todos"?"#/":"#/"+next;
      if(location.hash===targetHash){ cat=next; renderTabs(); renderGrid(); }
      else location.hash=targetHash;
      return;
    }
    if((b=t.closest("[data-img]"))){
      $("gmain").src=b.getAttribute("data-img");
      document.querySelectorAll(".gth button").forEach(function(x){ x.removeAttribute("aria-current"); x.setAttribute("aria-pressed",String(x===b)); });
      b.setAttribute("aria-current","true");
      return;
    }
    if((b=t.closest("[data-cor]"))){
      var v=b.getAttribute("data-cor");
      document.querySelectorAll("[data-cor]").forEach(function(x){ x.setAttribute("aria-checked",String(x===b)); });
      st.outra=v==="__outra"; $("corOutra").hidden=!st.outra;
      st.cor=st.outra?$("corOutra").value.trim():v;
      if(st.cor) clearNeed("oCor","corError");
      if(st.outra) $("corOutra").focus();
      return;
    }
    if((b=t.closest("[data-tam]"))){
      st.tam=b.getAttribute("data-tam");
      document.querySelectorAll("[data-tam]").forEach(function(x){ x.setAttribute("aria-checked",String(x===b)); });
      clearNeed("oTam","tamError");
      return;
    }
    if(t.id==="qm"){ st.qty=Math.max(1,st.qty-1); $("qty").value=st.qty; sub(); return; }
    if(t.id==="qp"){ st.qty=Math.min(99,st.qty+1); $("qty").value=st.qty; sub(); return; }
    if(t.id==="addBtn"||t.id==="addBtn2"){ addCurrent(); return; }
    var i,focusSel=null;
    if((b=t.closest("[data-inc]"))){ i=+b.getAttribute("data-inc"); if(cart[i]) cart[i].qty=Math.min(99,cart[i].qty+1); focusSel='[data-inc="'+i+'"]'; }
    else if((b=t.closest("[data-dec]"))){ i=+b.getAttribute("data-dec"); if(cart[i]) cart[i].qty=Math.max(1,cart[i].qty-1); focusSel='[data-dec="'+i+'"]'; }
    else if((b=t.closest("[data-rm]"))){ i=+b.getAttribute("data-rm"); cart.splice(i,1); focusSel='[data-rm="'+Math.min(i,Math.max(0,cart.length-1))+'"]'; }
    else if(t.id==="clr"||t.id==="clr2"){ if(confirm("Esvaziar o carrinho?")){ cart=[]; cartName=""; } else return; }
    else if(t.closest("#send")){
      var send=$("send"), key=orderKey();
      send.href=wa(build());
      if(sentOrderKey!==key){
        logOrder(key);
        if(window.smTrack){
          var tt=totals();
          smTrack("finalizar_pedido",{etapa:"clique",currency:"BRL",value:tt.total,
            items:cart.map(function(x){ var pp=BY[x.pid]; return {item_id:pp.id,item_name:pp.nome,price:pp.preco||0,quantity:x.qty}; })});
        }
      }
      return;
    }
    else return;
    sentOrderKey="";
    save(); renderCart(focusSel); badge();
    if(window.smBadge) window.smBadge();
  });
  document.addEventListener("input",function(e){
    var t=e.target;
    if(t.id==="qty"){ var n=parseInt(t.value,10); st.qty=isNaN(n)||n<1?1:Math.min(99,n); sub(); }
    else if(t.id==="pNome") st.nome=t.value;
    else if(t.id==="pObs") st.obs=t.value;
    else if(t.id==="corOutra"){ st.cor=t.value.trim(); if(st.cor) clearNeed("oCor","corError"); }
    else if(t.id==="tamK"){ st.tam=t.value; if(st.tam) clearNeed("oTam","tamError"); }
    else if(t.name==="arte"){ st.arte=t.value; sub(); }
    else if(t.id==="cNome"){
      cartName=t.value; sentOrderKey="";
      var send=$("send"); if(send) send.href=wa(build());
    }
  });
  document.addEventListener("change",function(e){
    if(e.target.id==="tamK"){ st.tam=e.target.value; if(st.tam) clearNeed("oTam","tamError"); }
    if(e.target.name==="arte"){ st.arte=e.target.value; sub(); }
  });
  document.addEventListener("focusout",function(e){ if(e.target.id==="qty") e.target.value=st.qty; });

  document.querySelectorAll("[data-wa]").forEach(function(a){ a.href=wa(a.getAttribute("data-wa")); a.target="_blank"; a.rel="noopener"; });
  window.addEventListener("hashchange",route);
  window.addEventListener("storage",function(){
    load(); badge();
    if(/^#\/carrinho/.test(location.hash)) renderCart();
  });
  load(); route();
})();
