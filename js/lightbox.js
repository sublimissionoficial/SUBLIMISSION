/* Visualizador de fotos: ampliar, passar para a próxima/anterior, teclado e gesto de arrastar */
(function(){
  var lb,im,cap,cnt,items=[],i=0,opener=null,x0=null;
  function build(){
    if(lb) return;
    lb=document.createElement("div"); lb.id="lb"; lb.className="lb"; lb.hidden=true;
    lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true"); lb.setAttribute("aria-label","Visualizador de fotos");
    lb.innerHTML='<button type="button" class="lbx" aria-label="Fechar">×</button>'+
      '<button type="button" class="lbn lbp" aria-label="Foto anterior">‹</button>'+
      '<figure class="lbf"><img alt=""><figcaption></figcaption></figure>'+
      '<button type="button" class="lbn lbq" aria-label="Próxima foto">›</button><div class="lbc" aria-live="polite"></div>';
    document.body.appendChild(lb);
    im=lb.querySelector("img"); cap=lb.querySelector("figcaption"); cnt=lb.querySelector(".lbc");
    lb.addEventListener("click",function(e){
      if(e.target.closest(".lbx")||e.target===lb||e.target.classList.contains("lbf")) return close();
      if(e.target.closest(".lbp")) return go(-1);
      if(e.target.closest(".lbq")) return go(1);
    });
    lb.addEventListener("touchstart",function(e){ x0=e.touches[0].clientX; },{passive:true});
    lb.addEventListener("touchend",function(e){ if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>50) go(dx<0?1:-1); },{passive:true});
  }
  function show(){
    var it=items[i]; im.src=it.src; im.alt=it.alt||""; cap.textContent=it.cap||"";
    cnt.textContent=items.length>1?(i+1)+" / "+items.length:"";
    lb.classList.toggle("one",items.length<2);
    [1,-1].forEach(function(d){ var n=items[(i+d+items.length)%items.length]; if(n){ var p=new Image(); p.src=n.src; } });
  }
  function open(list,start,from){
    build(); items=list; i=start<0?0:start; opener=from||null;
    show(); lb.hidden=false; document.documentElement.style.overflow="hidden";
    lb.querySelector(".lbx").focus();
  }
  function close(){ if(!lb||lb.hidden) return; lb.hidden=true; document.documentElement.style.overflow=""; if(opener&&opener.focus) opener.focus(); }
  function go(d){ if(items.length<2) return; i=(i+d+items.length)%items.length; show(); }
  document.addEventListener("keydown",function(e){
    if(!lb||lb.hidden) return;
    if(e.key==="Escape") close();
    else if(e.key==="ArrowRight") go(1);
    else if(e.key==="ArrowLeft") go(-1);
    else if(e.key==="Tab"){
      var f=[].slice.call(lb.querySelectorAll("button")).filter(function(el){return el.offsetParent!==null;});
      if(!f.length) return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener("click",function(e){
    var b=e.target.closest(".pbtn[data-full]");
    if(b){
      var scope=b.closest("[data-gal]")||document, nodes=[].slice.call(scope.querySelectorAll(".pbtn[data-full]"));
      open(nodes.map(function(n){ var f=n.parentNode.querySelector("figcaption"), g=n.querySelector("img"); return {src:n.getAttribute("data-full"),alt:g?g.alt:"",cap:f?f.textContent:""}; }),nodes.indexOf(b),b);
      e.preventDefault(); return;
    }
    var g=e.target.closest(".gmain-btn")||e.target.closest("#gmain");
    if(g){
      var main=document.getElementById("gmain"); if(!main) return;
      var th=[].slice.call(document.querySelectorAll(".gth button[data-img]")), cur=main.getAttribute("src");
      var list=th.length?th.map(function(t){ return {src:t.getAttribute("data-img"),alt:main.alt}; }):[{src:cur,alt:main.alt}];
      var at=0; list.forEach(function(it,k){ if(it.src===cur) at=k; });
      open(list,at,g);
    }
  });
})();
