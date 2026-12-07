/* ============================================================
   Sublimission - dados da loja (edite aqui para manter a loja)
   Para adicionar um produto, copie um bloco de PRODUTOS e ajuste.
   categoria: "kimonos" | "camisas" | "avulsos"
   preco: número em reais (null = sob consulta)
   opcoes: kimono (cor + tamanho de kimono), tamanhos (lista),
           nome (campo de nome), arte (escolha de arte), obs (observações)
   ============================================================ */
window.SM = {
  whatsapp: "5521995851494",
  instagram: "sublimission_",
  sheetUrl: "https://script.google.com/macros/s/AKfycbycydNajxbbUJxMHAAawI5MGRdYyojCPauovCMyViAL509bl9_MJF7sPM36a-Q5Vps/exec",            /* link do Apps Script (opcional) */
  vetorizacao: 40,         /* valor da vetorização da arte */
  categorias: [
    { id: "kimonos", nome: "Kimonos personalizados" },
    { id: "camisas", nome: "Camisas personalizadas" },
    { id: "avulsos", nome: "Personalizações avulsas" }
  ],
  cores: [["Branco","#f4f4f4"],["Azul","#1f4fd8"],["Preto","#111"],["Cinza","#8b8f98"]],
  tamanhosKimono: [
    ["Adulto", ["A0","A1","A2","A3","A4","A5"]],
    ["Feminino", ["F1","F2","F3","F4","F5"]],
    ["Infantil", ["M0","M1","M2","M3","M4"]]
  ],
  tamanhosCamisa: ["P","M","G","GG","XG"],
  produtos: [
    { id:"completa", categoria:"kimonos", nome:"Personalização completa", preco:170, destaque:"Mais pedido",
      resumo:"Nome, logo e arte da sua equipe no kimono.",
      descricao:"Peito, costas e calça, mais nome e barra personalizados, com a sua arte em alta definição. O kimono é o seu; a gente estampa.",
      imagens:["img/kimono-completo.jpg","img/port-1.webp","img/port-4.webp","img/port-6.webp","img/kimono-modelo.jpg"],
      opcoes:{ kimono:true, nome:true, arte:true, obs:true } },
    { id:"kit", selo:"Para equipes", categoria:"kimonos", nome:"Kit Padrão", preco:130,
      resumo:"Logo no peito, nas costas e na calça.",
      descricao:"Padronização para equipes: logo no peito, nas costas e na calça (coxa).",
      imagens:["img/kit-padrao.jpg"],
      opcoes:{ kimono:true, arte:true, obs:true } },
    { id:"bra", selo:"Para equipes", categoria:"kimonos", nome:"Padronização BRA", preco:150,
      resumo:"Seu nome e a sigla BRA nas costas.",
      descricao:"Nome e a sigla BRA nas costas do kimono, ideal para equipes e academias.",
      imagens:["img/kimono-bra.jpg"],
      opcoes:{ kimono:true, nome:true, obs:true } },
    { id:"kimono-anime", categoria:"kimonos", nome:"Kimono personalizado anime", preco:200,
      resumo:"Desenho anime em alta definição nas costas.",
      descricao:"Arte anime nas costas do kimono, com impressão em alta definição.",
      imagens:["img/kimono-dontgiveup.webp"],
      opcoes:{ kimono:true, obs:true } },
    { id:"camisa-triangulo", selo:"Oversized", categoria:"camisas", nome:"Camisa oversized Triângulo", preco:100,
      resumo:"Arte do Triângulo nas costas.",
      descricao:"Camisa oversized de treino com arte nas costas. Confira a tabela de medidas antes de escolher o tamanho.",
      imagens:["img/camisa-triangulo.webp"],
      opcoes:{ tamanhos:true, obs:true } },
    { id:"camisa-anime", selo:"Oversized", categoria:"camisas", nome:"Camisa oversized anime", preco:100,
      resumo:"Símbolo no peito e arte nas costas.",
      descricao:"Camisa oversized preta com símbolo no peito e arte anime nas costas.",
      imagens:["img/camisa-anime-mockup.webp"],
      opcoes:{ tamanhos:true, obs:true } },
    { id:"camisa-uchiha", selo:"Oversized", categoria:"camisas", nome:"Camisa anime Uchiha", preco:100,
      resumo:"Símbolo no peito e arte nas costas.",
      descricao:"Camisa anime Uchiha com símbolo no peito e arte nas costas.",
      imagens:["img/uchiha-modelo.jpg","img/uchiha-frente.jpg","img/uchiha-costas.jpg","img/uchiha-torii.jpg"],
      opcoes:{ tamanhos:true, obs:true } },
    { id:"av-peito", categoria:"avulsos", nome:"Logo no peito", preco:45,
      resumo:"Sua logo estampada no peito do kimono.", descricao:"Sua logo estampada no peito do kimono. Você envia o kimono ou usa o seu; a gente estampa.",
      imagens:["img/av-peito.jpg"],
      opcoes:{ kimono:true, arte:true, obs:true } },
    { id:"av-calca", categoria:"avulsos", nome:"Logo na calça (coxa)", preco:45,
      resumo:"Sua logo estampada na coxa da calça.", descricao:"Sua logo estampada na coxa da calça. Você envia o kimono ou usa o seu; a gente estampa.",
      imagens:["img/av-coxa.jpg"],
      opcoes:{ kimono:true, arte:true, obs:true } },
    { id:"av-nome", categoria:"avulsos", nome:"Nome nas costas", preco:55,
      resumo:"Seu nome estampado nas costas do kimono.", descricao:"Seu nome estampado nas costas do kimono. Você envia o kimono ou usa o seu; a gente estampa.",
      imagens:["img/av-nome.jpg"],
      opcoes:{ kimono:true, nome:true, arte:true, obs:true } },
    { id:"av-barra", categoria:"avulsos", nome:"Barra personalizada", preco:55,
      resumo:"Texto ou arte na barra do kimono.", descricao:"Texto ou arte na barra do kimono. Você envia o kimono ou usa o seu; a gente estampa.",
      imagens:["img/av-barra.jpg"],
      opcoes:{ kimono:true, arte:true, obs:true } },
    { id:"av-costas", categoria:"avulsos", nome:"Logo nas costas", preco:80,
      resumo:"Sua logo grande estampada nas costas.", descricao:"Sua logo grande estampada nas costas. Você envia o kimono ou usa o seu; a gente estampa.",
      imagens:["img/av-costas.jpg"],
      opcoes:{ kimono:true, arte:true, obs:true } }
  ]
};
