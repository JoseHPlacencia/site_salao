/* =====================================================================
   DADOS DO SALÃO: edite só este arquivo para atualizar o site.

   preco:   null mostra "Consultar valor".
            120 mostra "R$ 120".
   aPartir: true mostra "a partir de R$ 120".
   duracao: null esconde. Exemplo: "1h30".
   ===================================================================== */
const SALAO = {
  whatsapp: "5527996317759",

  servicos: [
    {
      id: "corte",
      grupo: "Corte",
      foto: "img/franja.jpg",
      alt: "Cliente com corte em camadas e franja cortininha",
      itens: [
        { nome: "Redesign de corte", desc: "Corte com leitura de visagismo: rosto, caimento do fio e rotina.", preco: null, aPartir: true, duracao: null },
        { nome: "Corte curto", desc: "Do chanel ao bem curtinho, com desenho e movimento.", preco: null, aPartir: true, duracao: null },
        { nome: "Corte para cachos e crespos", desc: "Forma e volume definidos com respeito à textura natural.", preco: null, aPartir: true, duracao: null },
        { nome: "Franja", desc: "Cortininha, bardot ou reta, sem precisar mexer no comprimento.", preco: null, aPartir: false, duracao: null }
      ]
    },
    {
      id: "cor",
      grupo: "Cor",
      foto: "img/loiro-perola.jpg",
      alt: "Cliente com cabelo longo ondulado em loiro pérola",
      itens: [
        { nome: "Loiro personalizado", desc: "Tom escolhido a partir da sua pele e do seu contraste, como o loiro pérola.", preco: null, aPartir: true, duracao: null },
        { nome: "Morena iluminada", desc: "Luz dourada feita só com coloração, sem pó descolorante.", preco: null, aPartir: true, duracao: null }
      ]
    },
    {
      id: "mentoria",
      grupo: "Para profissionais",
      foto: "img/black.jpg",
      alt: "Juliana finalizando o corte de um cabelo black",
      itens: [
        { nome: "Mentoria", desc: "Para cabeleireiros que querem desenvolver um olhar autoral de corte.", preco: null, aPartir: false, duracao: null }
      ]
    }
  ],

  /* tipo: "corte", "cor" ou "cachos" (pode ter mais de um) */
  portfolio: [
    { foto: "img/loiro-perola.jpg", titulo: "Loiro pérola", legenda: "Luz fria em ondas longas", tipo: ["cor"] },
    { foto: "img/franja.jpg", titulo: "Franja cortininha com desfiado longo", legenda: "Moldura leve para o rosto", tipo: ["corte"] },
    { foto: "img/curto-ondulado.jpg", titulo: "Curto ondulado", legenda: "Volume que acompanha o gesto", tipo: ["corte", "cachos"] },
    { foto: "img/morena-iluminada.jpg", titulo: "Morena iluminada dourada", legenda: "Dourado sem descolorante", tipo: ["cor"] },
    { foto: "img/black.jpg", titulo: "Black arredondado", legenda: "Escultura em crespo", tipo: ["corte", "cachos"] },
    { foto: "img/iluminado.jpg", titulo: "Longo com movimento", legenda: "Peso retirado, brilho mantido", tipo: ["corte", "cor"] },
    { foto: "img/corte-longo.jpg", titulo: "Camadas longas com franja", legenda: "Camadas que caem soltas", tipo: ["corte"] },
    { foto: "img/morena-iluminada-2.jpg", titulo: "Morena iluminada, outro ângulo", legenda: "A mesma luz, vista de perto", tipo: ["cor"] },
    { foto: "img/corte-riso.jpg", titulo: "Corte com franja", legenda: "O instante antes do espelho", tipo: ["corte"] }
  ],

  /* Para incluir mais profissionais, copie o bloco { ... } e troque os dados. */
  equipe: [
    {
      nome: "Juliana Diniz, a Daju",
      funcao: "Hair designer e visagista",
      foto: "img/juliana.jpg",
      bio: "Corta cabelo desde 2007 e já passou de 22 mil cortes. Especialista em corte autoral, cor e cabelos com textura.",
      instagram: "dajuhairdesign"
    }
  ],

  /* Trechos de avaliações públicas do Google */
  avaliacoes: [
    { texto: "Não cuida apenas do nosso cabelo, ela cuida da nossa essência.", nome: "Raizza F." },
    { texto: "Fui indicada e agora não largo mais.", nome: "Izadora P." },
    { texto: "Dá pra perceber o carinho e o capricho em cada atendimento.", nome: "Geany S." },
    { texto: "Agora com certeza serei sua cliente fiel.", nome: "Sonia C." },
    { texto: "Fiquei muito satisfeita com o atendimento, o cuidado e o carinho em cada detalhe.", nome: "Jessica A." }
  ],

  duvidas: [
    { grupo: "Agendamento", itens: [
      { p: "Como faço para agendar?", r: "Pela página de contato ou pelo botão “Agendar” de cada serviço. O WhatsApp abre com a mensagem pronta, e você combina o dia e o horário por lá." },
      { p: "Quais são os dias de atendimento?", r: "De terça a sábado, das 9h às 19h. Domingo e segunda o salão fica fechado." },
      { p: "E se eu me atrasar ou precisar remarcar?", r: "Avise pelo WhatsApp o quanto antes para verificar as opções de horário." }
    ] },
    { grupo: "Valores", itens: [
      { p: "Como descubro o valor do meu serviço?", r: "Mande pelo WhatsApp uma foto atual do cabelo e uma referência do que você gostaria. Isso ajuda a estimar o valor e o tempo." },
      { p: "Quais são as formas de pagamento?", r: "Confirme as opções pelo WhatsApp ao agendar." }
    ] },
    { grupo: "Seu cabelo", itens: [
      { p: "Vocês atendem cabelo cacheado e crespo?", r: "Sim. O corte respeita a textura natural e a forma como você gosta de usar o cabelo." },
      { p: "Dá para iluminar sem descolorante?", r: "A morena iluminada do salão é feita só com coloração, sem pó descolorante. Se ela serve para o seu cabelo, é na avaliação que se descobre." },
      { p: "O que é visagismo?", r: "É pensar o corte e a cor a partir de você: formato do rosto, tom de pele, caimento do fio e rotina." }
    ] },
    { grupo: "Sua visita", itens: [
      { p: "Onde fica o salão?", r: "Na R. Pôrto Alegre, 254, Loja 05, em Itapuã, Vila Velha. O mapa está na página de contato." },
      { p: "A entrada é acessível para cadeira de rodas?", r: "Sim, a entrada é acessível." },
      { p: "Tem estacionamento?", r: "Pergunte ao agendar, pelo WhatsApp." }
    ] }
  ]
};
