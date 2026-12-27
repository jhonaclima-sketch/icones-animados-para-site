"use strict";
/* ============ tema ============ */
var raiz = document.documentElement;
function aplicarTema(escuro){
  raiz.setAttribute("data-theme", escuro ? "dark" : "light");
  document.getElementById("rotuloTema").textContent = escuro ? "Tema claro" : "Tema escuro";
}
aplicarTema(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
document.getElementById("btnTema").addEventListener("click", function(){
  aplicarTema(raiz.getAttribute("data-theme") !== "dark");
});

/* ============ animações base (usadas na página e no código copiado) ============ */
var KEYFRAMES = {
  bate:"@keyframes bate{0%,100%{transform:scale(1)}18%{transform:scale(1.28)}36%{transform:scale(.96)}54%{transform:scale(1.16)}72%{transform:scale(1)}}",
  balanco:"@keyframes balanco{0%,100%{transform:rotate(0)}20%{transform:rotate(16deg)}40%{transform:rotate(-13deg)}60%{transform:rotate(8deg)}80%{transform:rotate(-5deg)}}",
  gira:"@keyframes gira{to{transform:rotate(360deg)}}",
  desliza:"@keyframes desliza{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}",
  pula:"@keyframes pula{0%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}70%{transform:translateY(1px)}}",
  treme:"@keyframes treme{0%,100%{transform:translateX(0)}20%{transform:translateX(-2.5px)}40%{transform:translateX(2.5px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}",
  inclina:"@keyframes inclina{0%,100%{transform:rotate(0)}50%{transform:rotate(-12deg) scale(1.08)}}",
  cresce:"@keyframes cresce{0%,100%{transform:scale(1)}50%{transform:scale(1.22)}}",
  vira:"@keyframes vira{0%{transform:rotateY(0)}100%{transform:rotateY(360deg)}}",
  flutua:"@keyframes flutua{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}",
  voa:"@keyframes voa{0%{transform:translate(0,0)}45%{transform:translate(5px,-5px)}100%{transform:translate(0,0)}}",
  giravolta:"@keyframes giravolta{0%{transform:rotate(0)}100%{transform:rotate(-360deg)}}"
};
var estiloAnim = document.createElement("style");
estiloAnim.textContent = Object.keys(KEYFRAMES).map(function(k){return KEYFRAMES[k];}).join("\n");
document.head.appendChild(estiloAnim);

/* ============ catálogo de ícones ============
   anim: nome da animação + duração (hover e clique)
   extra: CSS das partes internas; "&" é o botão do ícone */
var CATEGORIAS = {social:"Social", interface:"Interface", acoes:"Ações", comunicacao:"Comunicação", midia:"Mídia e sistema"};

var ICONES = [
{id:"coracao-curtir",nome:"Coração que curte",cat:"social",cor:"#ff5a76",gatilho:"Clique",anim:"bate .8s ease",
 desc:"Bate forte e enche de cor ao curtir, com partículas estourando ao redor.",
 svg:'<path class="preenchivel" d="M12 21C7 16.8 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.5-9 11.7z"/>',
 extra:"& .preenchivel{fill:transparent;transition:fill .25s}\n&.ativo .preenchivel{fill:currentColor}"},
{id:"coracao-batendo",nome:"Coração batendo",cat:"social",cor:"#f43f5e",gatilho:"Loop",anim:"bate 1.5s ease-in-out infinite",
 desc:"Batimento contínuo em loop, bom para saúde, namoro e páginas de doação.",
 svg:'<path d="M12 21C7 16.8 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.5-9 11.7z"/><path d="M5.5 12h3l1.5-2.5 2 4 1.5-1.5h5"/>'},
{id:"polegar",nome:"Polegar de like",cat:"social",cor:"#3b82f6",gatilho:"Clique",anim:"inclina .55s ease",
 desc:"Inclina e enche de cor quando a pessoa aprova. O like clássico, com vida.",
 svg:'<path class="preenchivel" d="M7 21V10M7 10l4.2-6.2c.9-.4 2 .3 2 1.4L12.6 9H19a2 2 0 0 1 2 2.4l-1.2 6.8A2 2 0 0 1 17.8 20H9a2 2 0 0 1-2-2zM3.5 10.5H7V21H3.5z"/>',
 extra:"& .preenchivel{fill:transparent;transition:fill .25s}\n&.ativo .preenchivel{fill:currentColor}"},
{id:"estrela",nome:"Estrela de favorito",cat:"social",cor:"#f59e0b",gatilho:"Clique",anim:"vira .7s ease",
 desc:"Gira como moeda e acende dourada ao favoritar. Perfeita para avaliações.",
 svg:'<path class="preenchivel" d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
 extra:"& .preenchivel{fill:transparent;transition:fill .25s}\n&.ativo .preenchivel{fill:currentColor}"},
{id:"marcador",nome:"Marcador de salvar",cat:"social",cor:"#8b5cf6",gatilho:"Clique",anim:"pula .55s ease",
 desc:"Desce e enche de cor ao salvar o item para ver depois.",
 svg:'<path class="preenchivel" d="M6.5 3.5h11V21L12 16.8 6.5 21z"/>',
 extra:"& .preenchivel{fill:transparent;transition:fill .25s}\n&.ativo .preenchivel{fill:currentColor}"},
{id:"compartilhar",nome:"Compartilhar",cat:"social",cor:"#0aa79a",gatilho:"Hover",anim:"cresce .5s ease",
 desc:"Os três pontos pulsam em sequência, como quem espalha a novidade.",
 svg:'<circle class="ponto p1" cx="6" cy="12" r="2.6"/><circle class="ponto p2" cx="17.5" cy="5.5" r="2.6"/><circle class="ponto p3" cx="17.5" cy="18.5" r="2.6"/><path d="M8.3 10.8l6.9-4M8.3 13.2l6.9 4"/>',
 extra:"& .ponto{fill:transparent;transition:fill .2s}\n&:hover .p1,&.ativo .p1{fill:currentColor}\n&:hover .p2,&.ativo .p2{fill:currentColor;transition-delay:.12s}\n&:hover .p3,&.ativo .p3{fill:currentColor;transition-delay:.24s}"},
{id:"seguir",nome:"Seguir pessoa",cat:"social",cor:"#06b6d4",gatilho:"Clique",anim:"pula .55s ease",
 desc:"O sinal de mais vira um certo quando você passa a seguir a pessoa.",
 svg:'<circle cx="10" cy="8" r="3.6"/><path d="M3.5 20c.8-3.4 3.4-5 6.5-5 1.4 0 2.7.3 3.8 1"/><path class="mais" d="M18.5 14.5v6M15.5 17.5h6"/><path class="certo" d="M15.5 17.8l2.2 2.2 4-4.2"/>',
 extra:"& .mais,& .certo{transition:opacity .25s,transform .35s;transform-origin:center}\n& .certo{opacity:0;transform:scale(.4)}\n&.ativo .mais{opacity:0;transform:rotate(90deg) scale(.4)}\n&.ativo .certo{opacity:1;transform:scale(1)}"},
{id:"comentario",nome:"Balão de comentário",cat:"social",cor:"#ec4899",gatilho:"Hover",anim:"balanco .7s ease",
 desc:"O balão balança e os pontinhos de digitação acendem um por um.",
 svg:'<path d="M21 12a8 8 0 0 1-8 8c-1.2 0-2.4-.3-3.4-.7L4 20.5l1.3-3.6A8 8 0 1 1 21 12z"/><circle class="d d1" cx="8.5" cy="12" r="1.15"/><circle class="d d2" cx="12" cy="12" r="1.15"/><circle class="d d3" cx="15.5" cy="12" r="1.15"/>',
 extra:"& .d{fill:currentColor;stroke:none;opacity:.35}\n&:hover .d,&.ativo .d{animation:piscadot 1s ease infinite}\n&:hover .d2,&.ativo .d2{animation-delay:.18s}\n&:hover .d3,&.ativo .d3{animation-delay:.36s}\n@keyframes piscadot{0%,100%{opacity:.35;transform:translateY(0)}40%{opacity:1;transform:translateY(-2px)}}" },

{id:"sino",nome:"Sino de notificações",cat:"interface",cor:"#f59e0b",gatilho:"Hover",anim:"balanco .8s ease",
 desc:"Balança de um lado para o outro com o badalo acompanhando o movimento.",
 svg:'<path d="M6 16v-5.5a6 6 0 0 1 12 0V16l1.6 2.6H4.4z"/><path class="badalo" d="M10 21a2.2 2.2 0 0 0 4 0"/>',
 extra:"& svg{transform-origin:50% 12%}\n& .badalo{transition:transform .3s}\n&:hover .badalo,&.ativo .badalo{transform:translateX(1.6px)}"},
{id:"engrenagem",nome:"Engrenagem girando",cat:"interface",cor:"#64748b",gatilho:"Hover",anim:"gira 2.4s linear infinite",
 desc:"Gira sem parar enquanto o mouse está em cima. O ícone de configurações vivo.",
 svg:'<circle cx="12" cy="12" r="3.4"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>'},
{id:"busca",nome:"Lupa de busca",cat:"interface",cor:"#6c4cf1",gatilho:"Hover",anim:"cresce .5s ease",
 desc:"A lupa aumenta e o brilho da lente desliza, como quem procura algo.",
 svg:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path class="brilho" d="M8.2 9.2a3.4 3.4 0 0 1 2-2.2"/>',
 extra:"& .brilho{opacity:0;transition:opacity .3s,transform .45s}\n&:hover .brilho,&.ativo .brilho{opacity:1;transform:translate(2.4px,2.4px)}"},
{id:"menu",nome:"Menu que vira X",cat:"interface",cor:"#334155",gatilho:"Clique",anim:"",
 desc:"As três linhas se transformam em X ao abrir o menu, e voltam ao fechar.",
 svg:'<path class="linha l1" d="M4 7h16"/><path class="linha l2" d="M4 12h16"/><path class="linha l3" d="M4 17h16"/>',
 extra:"& .linha{transition:transform .4s cubic-bezier(.3,1.3,.4,1),opacity .25s;transform-origin:center}\n&.ativo .l1{transform:translateY(5px) rotate(45deg)}\n&.ativo .l2{opacity:0;transform:scaleX(.2)}\n&.ativo .l3{transform:translateY(-5px) rotate(-45deg)}"},
{id:"olho",nome:"Olho que pisca",cat:"interface",cor:"#0ea5e9",gatilho:"Clique",anim:"",
 desc:"Pisca ao passar o mouse e fecha de vez ao clicar — mostrar e esconder senha.",
 svg:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle class="pupila" cx="12" cy="12" r="3.2"/><path class="risco" d="M4 4l16 16"/>',
 extra:"& .pupila{fill:currentColor;stroke:none;transition:transform .18s;transform-origin:center}\n&:hover .pupila{transform:scaleY(.12)}\n& .risco{stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .4s ease}\n&.ativo .pupila{transform:scaleY(.12)}\n&.ativo .risco{stroke-dashoffset:0}"},
{id:"cadeado",nome:"Cadeado que destranca",cat:"interface",cor:"#b45309",gatilho:"Clique",anim:"",
 desc:"A alça abre girando ao clicar. Entrar, sair, travar e destravar com um toque.",
 svg:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path class="alca" d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/><circle cx="12" cy="15.5" r="1.6"/>',
 extra:"& .alca{transition:transform .45s cubic-bezier(.3,1.4,.4,1);transform-origin:8.5px 10.5px;transform-box:view-box}\n&.ativo .alca{transform:rotate(-32deg)}"},
{id:"casa",nome:"Casa que pula",cat:"interface",cor:"#16a34a",gatilho:"Hover",anim:"pula .6s ease",
 desc:"Dá um pulinho acolhedor e a porta acende. Página inicial com cara de lar.",
 svg:'<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path class="porta" d="M10 20v-5h4v5"/>',
 extra:"& .porta{fill:transparent;transition:fill .3s}\n&:hover .porta,&.ativo .porta{fill:currentColor}"},
{id:"calendario",nome:"Calendário que vira a folha",cat:"interface",cor:"#dc2626",gatilho:"Hover",anim:"",
 desc:"A folha do calendário vira como página, mostrando os dias marcados.",
 svg:'<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><g class="folha"><circle cx="8" cy="14" r="1.1"/><circle cx="12" cy="14" r="1.1"/><circle cx="16" cy="14" r="1.1"/><circle cx="8" cy="17.6" r="1.1"/><circle cx="12" cy="17.6" r="1.1"/></g>',
 extra:"& .folha circle{fill:currentColor;stroke:none}\n& .folha{transition:transform .45s ease;transform-origin:top center}\n&:hover .folha,&.ativo .folha{transform:scaleY(.25);opacity:.35}"},

{id:"lixeira",nome:"Lixeira que abre",cat:"acoes",cor:"#ef4444",gatilho:"Hover",anim:"treme .45s ease",
 desc:"A tampa levanta e a lixeira treme de leve, avisando que vai excluir.",
 svg:'<path class="tampa" d="M4 7h16M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2"/><path d="M6 7l1 13a1.6 1.6 0 0 0 1.6 1.5h6.8A1.6 1.6 0 0 0 17 20l1-13"/><path d="M10 11v6M14 11v6"/>',
 extra:"& .tampa{transition:transform .4s cubic-bezier(.3,1.4,.4,1);transform-origin:18px 7px;transform-box:view-box}\n&:hover .tampa,&.ativo .tampa{transform:rotate(-24deg) translateY(-1px)}"},
{id:"baixar",nome:"Baixar arquivo",cat:"acoes",cor:"#2563eb",gatilho:"Hover",anim:"",
 desc:"A seta desce empurrando para a bandeja, em loop enquanto o mouse está em cima.",
 svg:'<path class="seta-baixo" d="M12 3.5V15M7 10.5l5 5 5-5"/><path d="M4 19.5h16"/>',
 extra:"&:hover .seta-baixo,&.ativo .seta-baixo{animation:desce 1s ease-in-out infinite}\n@keyframes desce{0%,100%{transform:translateY(0)}50%{transform:translateY(2.6px)}}"},
{id:"enviar",nome:"Avião de enviar",cat:"acoes",cor:"#0284c7",gatilho:"Hover",anim:"voa .7s ease",
 desc:"O aviãozinho de papel decola na diagonal, pronto para mandar a mensagem.",
 svg:'<path d="M21 3L10.2 13.8M21 3l-6.8 18-3.4-7.2L3.6 10.4z"/>'},
{id:"editar",nome:"Lápis que escreve",cat:"acoes",cor:"#d97706",gatilho:"Hover",anim:"",
 desc:"O lápis risca uma linha embaixo, como quem está escrevendo de verdade.",
 svg:'<path class="lapis" d="M14.5 5.5l4 4L9 19l-4.6 1.1L5.5 15.5z"/><path class="risco-escrita" d="M4 21.5h16"/>',
 extra:"& .lapis{transition:transform .45s ease}\n&:hover .lapis,&.ativo .lapis{transform:translate(2px,-1.4px) rotate(6deg)}\n& .risco-escrita{stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset .55s ease}\n&:hover .risco-escrita,&.ativo .risco-escrita{stroke-dashoffset:0}"},
{id:"copiar",nome:"Copiar folhas",cat:"acoes",cor:"#7c3aed",gatilho:"Clique",anim:"",
 desc:"A folha da frente desliza para o lado, mostrando que o conteúdo foi duplicado.",
 svg:'<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path class="folha-atras" d="M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
 extra:"& .folha-atras{transition:transform .4s cubic-bezier(.3,1.4,.4,1)}\n&:hover .folha-atras,&.ativo .folha-atras{transform:translate(-2.4px,-2.4px)}"},
{id:"certo",nome:"Certo que se desenha",cat:"acoes",cor:"#16a34a",gatilho:"Clique",anim:"",
 desc:"O círculo e o sinal de certo se desenham traço a traço ao confirmar.",
 svg:'<circle class="circulo" cx="12" cy="12" r="9"/><path class="sinal" d="M8 12.4l2.8 2.8L16.4 9.4"/>',
 extra:"& .circulo{stroke-dasharray:57;stroke-dashoffset:57;transition:stroke-dashoffset .7s ease}\n& .sinal{stroke-dasharray:13;stroke-dashoffset:13;transition:stroke-dashoffset .45s ease .45s}\n&:hover .circulo,&.ativo .circulo{stroke-dashoffset:0}\n&:hover .sinal,&.ativo .sinal{stroke-dashoffset:0}"},
{id:"mais",nome:"Mais que vira X",cat:"acoes",cor:"#0891b2",gatilho:"Clique",anim:"",
 desc:"Gira 45 graus e vira X. Abrir e fechar painéis com um único ícone.",
 svg:'<path class="cruz" d="M12 5v14M5 12h14"/>',
 extra:"& .cruz{transition:transform .45s cubic-bezier(.3,1.5,.4,1);transform-origin:center}\n&.ativo .cruz{transform:rotate(45deg)}"},
{id:"seta",nome:"Seta que desliza",cat:"acoes",cor:"#6c4cf1",gatilho:"Hover",anim:"desliza .8s ease-in-out infinite",
 desc:"Vai e volta apontando o caminho. O convite perfeito para “continuar”.",
 svg:'<path d="M4 12h15M13.5 6l6 6-6 6"/>'},

{id:"envelope",nome:"Envelope que abre",cat:"comunicacao",cor:"#db2777",gatilho:"Hover",anim:"",
 desc:"A aba do envelope levanta e a cartinha aparece um pouquinho.",
 svg:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path class="aba" d="M3.8 7.2L12 13l8.2-5.8"/>',
 extra:"& .aba{transition:transform .45s ease;transform-origin:top center}\n&:hover .aba,&.ativo .aba{transform:scaleY(-.75) translateY(1px)}"},
{id:"telefone",nome:"Telefone tocando",cat:"comunicacao",cor:"#059669",gatilho:"Hover",anim:"treme .5s ease infinite",
 desc:"Treme como telefone vibrando na mesa, com ondinhas de chamada ao lado.",
 svg:'<path d="M5 4h4l1.8 4.8-2.4 1.8a12.5 12.5 0 0 0 5 5l1.8-2.4L20 15v4a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 6.2 2 2 0 0 1 5 4z"/><path class="onda-tel" d="M15.5 3.5a5 5 0 0 1 5 5M18 1.8a8 8 0 0 1 4.2 4.2" transform="translate(-1.5,1)"/>',
 extra:"& .onda-tel{opacity:0;transition:opacity .3s}\n&:hover .onda-tel,&.ativo .onda-tel{opacity:1}"},
{id:"digitando",nome:"Digitando no chat",cat:"comunicacao",cor:"#6366f1",gatilho:"Loop",anim:"",
 desc:"Os três pontinhos pulam em onda, igualzinho ao “está digitando…” dos chats.",
 svg:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z"/><circle class="d d1" cx="8.3" cy="11.5" r="1.2"/><circle class="d d2" cx="12" cy="11.5" r="1.2"/><circle class="d d3" cx="15.7" cy="11.5" r="1.2"/>',
 extra:"& .d{fill:currentColor;stroke:none;animation:piscadot 1.2s ease-in-out infinite}\n& .d2{animation-delay:.18s}\n& .d3{animation-delay:.36s}\n@keyframes piscadot{0%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-2.4px)}}"},
{id:"wifi",nome:"Sinal de Wi-Fi",cat:"comunicacao",cor:"#0284c7",gatilho:"Loop",anim:"",
 desc:"As ondas do sinal acendem da menor para a maior, como conexão chegando.",
 svg:'<path class="arco a3" d="M2.8 9.5a14.5 14.5 0 0 1 18.4 0"/><path class="arco a2" d="M6 13.2a9.5 9.5 0 0 1 12 0"/><path class="arco a1" d="M9.2 16.8a5 5 0 0 1 5.6 0"/><circle class="ponto-wifi" cx="12" cy="19.8" r="1.4"/>',
 extra:"& .ponto-wifi{fill:currentColor;stroke:none}\n& .arco{animation:acende 1.8s ease-in-out infinite}\n& .a2{animation-delay:.3s}\n& .a3{animation-delay:.6s}\n@keyframes acende{0%,100%{opacity:.22}45%{opacity:1}}"},
{id:"microfone",nome:"Microfone gravando",cat:"comunicacao",cor:"#e11d48",gatilho:"Clique",anim:"",
 desc:"Ao clicar, o microfone acende e as ondas de voz pulsam ao redor.",
 svg:'<rect class="capsula" x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/><path class="voz" d="M3 8.5a9.5 9.5 0 0 0 0 5M21 8.5a9.5 9.5 0 0 1 0 5"/>',
 extra:"& .capsula{fill:transparent;transition:fill .3s}\n& .voz{opacity:0;transition:opacity .3s}\n&.ativo .capsula{fill:currentColor}\n&.ativo .voz{opacity:1;animation:acende 1.2s ease-in-out infinite}\n@keyframes acende{0%,100%{opacity:.25}50%{opacity:1}}"},
{id:"localizacao",nome:"Pin de localização",cat:"comunicacao",cor:"#ea580c",gatilho:"Hover",anim:"pula .7s ease-in-out infinite",
 desc:"Quica sobre o mapa com a sombrinha encolhendo embaixo, igual a app de entrega.",
 svg:'<path d="M12 21s-6.8-5.4-6.8-10.4a6.8 6.8 0 0 1 13.6 0C18.8 15.6 12 21 12 21z"/><circle cx="12" cy="10.4" r="2.6"/>'},

{id:"play",nome:"Play e pause",cat:"midia",cor:"#7c3aed",gatilho:"Clique",anim:"",
 desc:"O triângulo vira duas barrinhas ao clicar. Tocar e pausar sem trocar de ícone.",
 svg:'<circle cx="12" cy="12" r="9.2"/><path class="triangulo" d="M10 8.2l6 3.8-6 3.8z"/><path class="barras" d="M9.6 8.4v7.2M14.4 8.4v7.2"/>',
 extra:"& .triangulo{fill:currentColor;transition:opacity .25s,transform .35s;transform-origin:center}\n& .barras{opacity:0;transition:opacity .25s,transform .35s;transform-origin:center;transform:scale(.6)}\n&.ativo .triangulo{opacity:0;transform:scale(.6) rotate(90deg)}\n&.ativo .barras{opacity:1;transform:scale(1)}"},
{id:"volume",nome:"Volume com ondas",cat:"midia",cor:"#0d9488",gatilho:"Clique",anim:"",
 desc:"As ondas de som aparecem em sequência ao ligar o som, e somem ao silenciar.",
 svg:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="som s1" d="M15 9.8a3.4 3.4 0 0 1 0 4.4"/><path class="som s2" d="M17.6 7.4a6.6 6.6 0 0 1 0 9.2"/>',
 extra:"& .som{opacity:0;transform:translateX(-2px);transition:opacity .3s,transform .35s}\n&.ativo .s1{opacity:1;transform:none}\n&.ativo .s2{opacity:1;transform:none;transition-delay:.14s}"},
{id:"camera",nome:"Câmera com flash",cat:"midia",cor:"#475569",gatilho:"Clique",anim:"",
 desc:"A lente fecha como obturador e o flash pisca ao tirar a foto.",
 svg:'<path d="M4 8h2.6l1.8-2.6h7.2L17.4 8H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z"/><circle class="lente" cx="12" cy="13.6" r="3.6"/><circle class="flash" cx="18.4" cy="11" r="1.15"/>',
 extra:"& .lente{transition:transform .22s;transform-origin:center}\n& .flash{fill:currentColor;stroke:none;opacity:.25}\n&:active .lente,&.ativo .lente{transform:scale(.55)}\n&.ativo .flash{opacity:1}"},
{id:"tema",nome:"Sol que vira lua",cat:"midia",cor:"#f59e0b",gatilho:"Clique",anim:"",
 desc:"O sol gira, os raios somem e nasce a lua. O botão de tema claro e escuro.",
 svg:'<circle class="miolo" cx="12" cy="12" r="4"/><g class="raios"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></g><path class="lua" d="M20.5 14.5A8.8 8.8 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11z"/>',
 extra:"& .miolo,& .raios{transition:opacity .35s,transform .5s;transform-origin:center}\n& .lua{opacity:0;transform:rotate(-50deg) scale(.6);transform-origin:center;transition:opacity .35s,transform .5s}\n&.ativo .miolo,&.ativo .raios{opacity:0;transform:rotate(70deg) scale(.5)}\n&.ativo .lua{opacity:1;transform:none}"},
{id:"bateria",nome:"Bateria carregando",cat:"midia",cor:"#16a34a",gatilho:"Loop",anim:"",
 desc:"A carga enche aos poucos com o raio piscando. Carregando de verdade.",
 svg:'<rect x="2.5" y="8" width="17" height="8.5" rx="2.5"/><path d="M22 11v2.5"/><rect class="carga" x="4.8" y="10.3" width="12.4" height="3.9" rx="1.4"/><path class="raio" d="M11.6 9.6L9.4 12.8h2l-1 2.6 3-3.6h-2.1z"/>',
 extra:"& .carga{fill:currentColor;stroke:none;opacity:.28;transform-origin:left center;animation:enche 2.6s ease-in-out infinite}\n& .raio{fill:currentColor;stroke:none;animation:piscaraio 1.3s ease-in-out infinite}\n@keyframes enche{0%{transform:scaleX(.18)}70%,100%{transform:scaleX(1)}}\n@keyframes piscaraio{0%,100%{opacity:.35}50%{opacity:1}}"},
{id:"relogio",nome:"Relógio andando",cat:"midia",cor:"#334155",gatilho:"Loop",anim:"",
 desc:"Os ponteiros giram em velocidades diferentes, como o tempo passando rápido.",
 svg:'<circle cx="12" cy="12" r="9.2"/><path class="ponteiro-hora" d="M12 12V8"/><path class="ponteiro-min" d="M12 12l3.4 2"/>',
 extra:"& .ponteiro-hora,& .ponteiro-min{transform-origin:12px 12px;transform-box:view-box}\n& .ponteiro-min{animation:gira 7s linear infinite}\n& .ponteiro-hora{animation:gira 42s linear infinite}\n@keyframes gira{to{transform:rotate(360deg)}}"},
{id:"nuvem",nome:"Nuvem de envio",cat:"midia",cor:"#38bdf8",gatilho:"Hover",anim:"flutua 2.2s ease-in-out infinite",
 desc:"Flutua de leve e a seta sobe para dentro da nuvem ao passar o mouse.",
 svg:'<path d="M7 18.5a4.5 4.5 0 0 1-.6-8.9 6 6 0 0 1 11.5 1.2A4 4 0 0 1 17.5 18.5z"/><path class="seta-nuvem" d="M12 20.8v-5.4M9.4 18l2.6-2.6L14.6 18"/>',
 extra:"& .seta-nuvem{transition:transform .45s ease}\n&:hover .seta-nuvem,&.ativo .seta-nuvem{transform:translateY(-2.2px)}"},
{id:"carrinho",nome:"Carrinho andando",cat:"midia",cor:"#ea580c",gatilho:"Hover",anim:"",
 desc:"O carrinho balança e as rodinhas giram, como se estivesse rolando pela loja.",
 svg:'<path class="corpo-carrinho" d="M3 4h2.4l2.2 11h10.6l2-8H6.2"/><circle class="roda r1" cx="9.4" cy="19.6" r="1.7"/><circle class="roda r2" cx="17" cy="19.6" r="1.7"/><path class="raio-roda" d="M9.4 18.2v2.8M17 18.2v2.8"/>',
 extra:"&:hover .corpo-carrinho,&.ativo .corpo-carrinho{animation:balancacarro .6s ease-in-out infinite}\n& .raio-roda{opacity:0}\n&:hover .roda,&.ativo .roda{animation:pulso-roda .6s ease-in-out infinite}\n@keyframes balancacarro{0%,100%{transform:translateX(0) rotate(0)}50%{transform:translateX(1.6px) rotate(1.6deg)}}\n@keyframes pulso-roda{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}"}
];

/* injeta o CSS das partes internas, escopado por cartão */
var estiloPartes = document.createElement("style");
estiloPartes.textContent = ICONES.filter(function(i){return i.extra;}).map(function(i){
  return i.extra.replace(/&/g, '.cartao[data-id="'+i.id+'"] .botao-icone');
}).join("\n");
document.head.appendChild(estiloPartes);

/* animação principal por ícone (hover + clique) */
var estiloPrincipal = document.createElement("style");
estiloPrincipal.textContent = ICONES.filter(function(i){return i.anim;}).map(function(i){
  var sel = '.cartao[data-id="'+i.id+'"] .botao-icone';
  return sel+":hover svg,"+sel+".ativo svg{animation:"+i.anim+"}";
}).join("\n");
document.head.appendChild(estiloPrincipal);

function svgCompleto(icone){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icone.svg+'</svg>';
}

function codigoParaCopiar(icone){
  var regras = "";
  if (icone.anim){
    var nomeAnim = icone.anim.split(" ")[0];
    regras += ".icone-animado:hover svg,.icone-animado.ativo svg{animation:"+icone.anim+"}\n";
    if (KEYFRAMES[nomeAnim]) regras += KEYFRAMES[nomeAnim]+"\n";
  }
  if (icone.extra) regras += icone.extra.replace(/&/g, ".icone-animado")+"\n";
  return "<!-- "+icone.nome+" · Ícones Animados para Site -->\n"+
  '<button class="icone-animado" type="button" aria-label="'+icone.nome+'" onclick="this.classList.toggle(\'ativo\')">\n  '+
  svgCompleto(icone)+"\n</button>\n"+
  "<style>\n"+
  ".icone-animado{width:64px;height:64px;border:0;border-radius:18px;background:transparent;color:"+icone.cor+";display:grid;place-items:center;cursor:pointer;transition:background .25s}\n"+
  ".icone-animado:hover{background:color-mix(in srgb,"+icone.cor+" 14%,transparent)}\n"+
  ".icone-animado:active{transform:scale(.92)}\n"+
  ".icone-animado svg{width:36px;height:36px;overflow:visible}\n"+
  ".icone-animado svg *{transform-box:fill-box}\n"+
  regras+
  "@media (prefers-reduced-motion:reduce){.icone-animado *{animation:none!important;transition:none!important}}\n"+
  "</style>";
}

/* ============ grade, busca e filtros ============ */
var grade = document.getElementById("grade");
var contagem = document.getElementById("contagem");
var busca = document.getElementById("busca");
var categoriaAtiva = "todos";
document.getElementById("totalIcones").textContent = ICONES.length;

var filtrosEl = document.getElementById("filtros");
[{id:"todos",nome:"Todos"}].concat(Object.keys(CATEGORIAS).map(function(k){return {id:k,nome:CATEGORIAS[k]};})).forEach(function(f){
  var b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.textContent = f.nome;
  b.setAttribute("aria-pressed", f.id === "todos" ? "true" : "false");
  b.addEventListener("click", function(){
    categoriaAtiva = f.id;
    filtrosEl.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed","false");});
    b.setAttribute("aria-pressed","true");
    renderizar();
  });
  filtrosEl.appendChild(b);
});

function normalizar(t){ return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }

var iconeCopiar = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
var iconeCerto = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';

function estourarParticulas(botao, cor){
  for (var i = 0; i < 10; i++){
    var p = document.createElement("span");
    p.className = "particula";
    var ang = (Math.PI * 2 * i) / 10 + Math.random() * .5;
    var dist = 34 + Math.random() * 22;
    p.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    p.style.setProperty("--dy", Math.sin(ang) * dist + "px");
    p.style.background = i % 3 === 0 ? "var(--amber)" : cor;
    botao.appendChild(p);
    (function(el){ setTimeout(function(){ el.remove(); }, 700); })(p);
  }
}

function renderizar(){
  var termo = normalizar(busca.value.trim());
  var lista = ICONES.filter(function(i){
    if (categoriaAtiva !== "todos" && i.cat !== categoriaAtiva) return false;
    if (!termo) return true;
    return normalizar(i.nome+" "+i.desc+" "+CATEGORIAS[i.cat]).indexOf(termo) !== -1;
  });
  grade.innerHTML = "";
  contagem.textContent = lista.length === ICONES.length
    ? "Mostrando os "+lista.length+" ícones — passe o mouse ou toque para animar."
    : "Mostrando "+lista.length+" de "+ICONES.length+" ícones.";

  if (!lista.length){
    var vazio = document.createElement("div");
    vazio.className = "vazio";
    vazio.innerHTML = "<strong>Nenhum ícone encontrado</strong>Tente outra palavra, como “coração”, “sino” ou “baixar”.";
    var limpar = document.createElement("button");
    limpar.type = "button"; limpar.textContent = "Limpar busca e filtros";
    limpar.addEventListener("click", function(){
      busca.value = ""; categoriaAtiva = "todos";
      filtrosEl.querySelectorAll(".chip").forEach(function(c,idx){ c.setAttribute("aria-pressed", idx===0 ? "true" : "false"); });
      renderizar();
    });
    vazio.appendChild(document.createElement("br"));
    vazio.appendChild(limpar);
    grade.appendChild(vazio);
    return;
  }

  lista.forEach(function(icone){
    var cartao = document.createElement("article");
    cartao.className = "cartao";
    cartao.setAttribute("data-id", icone.id);
    cartao.style.setProperty("--cor", icone.cor);

    var palco = document.createElement("div"); palco.className = "palco";
    var gatilho = document.createElement("span"); gatilho.className = "gatilho"; gatilho.textContent = icone.gatilho;
    var botao = document.createElement("button");
    botao.type = "button"; botao.className = "botao-icone";
    botao.setAttribute("aria-label", icone.nome+" — tocar para animar");
    botao.setAttribute("aria-pressed", "false");
    botao.innerHTML = svgCompleto(icone);
    botao.addEventListener("click", function(){
      var ligou = botao.classList.toggle("ativo");
      botao.setAttribute("aria-pressed", ligou ? "true" : "false");
      if (ligou) estourarParticulas(botao, icone.cor);
    });
    palco.appendChild(gatilho); palco.appendChild(botao);

    var titulo = document.createElement("h3"); titulo.textContent = icone.nome;
    var desc = document.createElement("p"); desc.className = "desc"; desc.textContent = icone.desc;

    var meta = document.createElement("div"); meta.className = "meta";
    var cat = document.createElement("span"); cat.className = "categoria"; cat.textContent = CATEGORIAS[icone.cat];
    meta.appendChild(cat);

    var acoes = document.createElement("div"); acoes.className = "acoes";
    var btnCopiar = document.createElement("button");
    btnCopiar.type = "button"; btnCopiar.className = "btn-copiar";
    btnCopiar.innerHTML = iconeCopiar + "<span>Copiar código</span>";
    btnCopiar.addEventListener("click", function(){ copiar(codigoParaCopiar(icone), icone.nome, btnCopiar); });
    acoes.appendChild(btnCopiar);

    var detalhes = document.createElement("details"); detalhes.className = "codigo";
    var resumo = document.createElement("summary"); resumo.textContent = "Ver código";
    var pre = document.createElement("pre"); pre.textContent = codigoParaCopiar(icone);
    detalhes.appendChild(resumo); detalhes.appendChild(pre);

    cartao.appendChild(palco); cartao.appendChild(titulo); cartao.appendChild(desc);
    cartao.appendChild(meta); cartao.appendChild(acoes); cartao.appendChild(detalhes);
    grade.appendChild(cartao);
  });
}
busca.addEventListener("input", renderizar);
renderizar();

/* ============ copiar + toast ============ */
var toast = document.getElementById("toast");
var toastTimer = null;
function mostrarToast(msg){
  toast.textContent = msg;
  toast.classList.add("mostra");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove("mostra"); }, 2600);
}
function copiar(texto, nome, botao){
  function sucesso(){
    mostrarToast("Código do ícone “"+nome+"” copiado. É só colar no seu site.");
    var original = botao.innerHTML;
    botao.classList.add("copiado");
    botao.innerHTML = iconeCerto + "<span>Copiado!</span>";
    setTimeout(function(){ botao.classList.remove("copiado"); botao.innerHTML = original; }, 2200);
  }
  function reserva(){
    var ta = document.createElement("textarea");
    ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); sucesso(); }
    catch(e){ mostrarToast("Não consegui copiar — abra “Ver código” e copie manualmente."); }
    ta.remove();
  }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(texto).then(sucesso, reserva);
  } else reserva();
}

/* ============ toques: demos interativas ============ */
/* 1. curtir que estoura */
var demoCoracao = document.getElementById("demoCoracao");
var contaCurtidas = document.getElementById("contaCurtidas");
var curtidas = 128;
demoCoracao.addEventListener("click", function(){
  var ligou = demoCoracao.classList.toggle("ativo");
  demoCoracao.setAttribute("aria-pressed", ligou ? "true" : "false");
  curtidas += ligou ? 1 : -1;
  contaCurtidas.textContent = curtidas + " curtidas";
  if (ligou) estourarParticulas(demoCoracao, "#ff5a76");
});
/* 2. botão que afunda */
var demoPressiona = document.getElementById("demoPressiona");
demoPressiona.addEventListener("click", function(){
  demoPressiona.textContent = "Sentiu o clique? ✓";
  setTimeout(function(){ demoPressiona.textContent = "Pressione e segure"; }, 1600);
});
/* 3. ondulação */
var demoOnda = document.getElementById("demoOnda");
demoOnda.addEventListener("click", function(ev){
  var r = demoOnda.getBoundingClientRect();
  var onda = document.createElement("span");
  onda.className = "onda";
  var tam = Math.max(r.width, r.height) * 2.2;
  onda.style.width = onda.style.height = tam + "px";
  onda.style.left = ((ev.clientX || r.left + r.width/2) - r.left) + "px";
  onda.style.top = ((ev.clientY || r.top + r.height/2) - r.top) + "px";
  demoOnda.appendChild(onda);
  setTimeout(function(){ onda.remove(); }, 650);
});
/* 4. interruptor com mola */
var demoInterruptor = document.getElementById("demoInterruptor");
demoInterruptor.addEventListener("click", function(){
  var ligado = demoInterruptor.getAttribute("aria-checked") === "true";
  demoInterruptor.setAttribute("aria-checked", ligado ? "false" : "true");
});
/* 5. número que pula */
var valorContador = document.getElementById("valorContador");
var numero = 0;
document.getElementById("demoMais").addEventListener("click", function(){
  numero++;
  valorContador.textContent = numero;
  valorContador.classList.remove("pulou");
  void valorContador.offsetWidth;
  valorContador.classList.add("pulou");
});
/* 6. abas que deslizam */
var demoAbas = document.getElementById("demoAbas");
var indicador = demoAbas.querySelector(".indicador");
var botoesAbas = demoAbas.querySelectorAll("button");
function moverIndicador(botao){
  indicador.style.left = botao.offsetLeft + "px";
  indicador.style.width = botao.offsetWidth + "px";
}
botoesAbas.forEach(function(b){
  b.addEventListener("click", function(){
    botoesAbas.forEach(function(x){ x.setAttribute("aria-selected","false"); });
    b.setAttribute("aria-selected","true");
    moverIndicador(b);
  });
});
requestAnimationFrame(function(){ moverIndicador(botoesAbas[0]); });
window.addEventListener("resize", function(){
  var atual = demoAbas.querySelector('[aria-selected="true"]');
  if (atual) moverIndicador(atual);
});
/* 7. carregando que vira certo */
var demoCarrega = document.getElementById("demoCarrega");
var textoCarrega = demoCarrega.querySelector(".texto");
var carregando = false;
demoCarrega.addEventListener("click", function(){
  if (carregando) return;
  carregando = true;
  demoCarrega.classList.remove("pronto");
  demoCarrega.classList.add("carregando");
  textoCarrega.textContent = "Salvando…";
  setTimeout(function(){
    demoCarrega.classList.remove("carregando");
    demoCarrega.classList.add("pronto");
    textoCarrega.textContent = "✓ Pronto, salvo!";
    setTimeout(function(){
      demoCarrega.classList.remove("pronto");
      textoCarrega.textContent = "Salvar alterações";
      carregando = false;
    }, 1800);
  }, 1100);
});
/* 8. erro que treme */
var demoCampo = document.getElementById("demoCampo");
var campoNome = document.getElementById("campoNome");
var recadoCampo = document.getElementById("recadoCampo");
demoCampo.addEventListener("submit", function(ev){
  ev.preventDefault();
  var nome = campoNome.value.trim();
  if (nome.length < 2){
    recadoCampo.textContent = "Escreva seu nome para continuar.";
    recadoCampo.style.color = "#e11d48";
    demoCampo.classList.remove("treme");
    void demoCampo.offsetWidth;
    demoCampo.classList.add("treme");
    campoNome.focus();
  } else {
    recadoCampo.textContent = "✓ Recebido, " + nome.split(" ")[0] + "! Obrigado.";
    recadoCampo.style.color = "#16a34a";
  }
});
/* 9. aviso que sobe */
var avisoDemo = document.getElementById("avisoDemo");
var avisoTimer = null;
document.getElementById("demoAviso").addEventListener("click", function(){
  avisoDemo.classList.add("mostra");
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(function(){ avisoDemo.classList.remove("mostra"); }, 2400);
});
