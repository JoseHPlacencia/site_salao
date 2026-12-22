#!/usr/bin/env python3
"""Gera as páginas de site/ com o mesmo cabeçalho, menu e rodapé.
Uso: python3 gerar.py. Textos de serviços, portfólio, equipe, avaliações e dúvidas ficam em site/js/dados.js."""
V = 20
URL = "https://josehplacencia.github.io/site_salao/"  # endereço publicado; troque se usar domínio próprio
WA = 'data-zap="Olá! Vim pelo site e queria agendar um horário." href="https://wa.me/5527996317759"'
NAV = [("servicos.html", "Serviços e valores"), ("portfolio.html", "Portfólio"), ("equipe.html", "Equipe"),
       ("avaliacoes.html", "Avaliações"), ("duvidas.html", "Dúvidas"), ("contato.html", "Contato")]
# Entrada completa: sempre que se chega ao início de fora; nas outras páginas, só na primeira visita
INTRO = '''(function(c){c.add("js");try{var s=sessionStorage,p=s.getItem("cortina"),v=s.getItem("viu"),n=performance.getEntriesByType("navigation")[0];s.removeItem("cortina");s.setItem("viu","1");if(!p&&!(n&&n.type=="back_forward"&&v)&&(!v||/(^|\\/)(index\\.html)?$/.test(location.pathname)))c.add("intro")}catch(e){c.add("intro")}})(document.documentElement.classList)'''
LOGO = '''<svg class="desenho" viewBox="-8 -10 402 192"><g class="d"><path class="tronco" d="M4 -3.25V103.25" pathLength="1"/><path class="barriga" d="M4 0H30C60 0 74 22 74 50C74 78 60 100 30 100H4"/></g><g class="a"><line class="perna" x1="150" y1="0" x2="110" y2="100" pathLength="1"/><line class="perna" x1="150" y1="0" x2="190" y2="100" pathLength="1"/><path class="mecha" d="M125 63C141 63 159 63 175 63"/></g><g class="j"><path class="haste" d="M262 72V0" pathLength="1"/><path class="mecha" d="M262 72C262 90 252 100 240 100C228 100 221 94 218 84"/></g><g class="u"><path d="M312 0V62C312 86 326 100 346 100C366 100 380 86 380 62V0"/></g><text x="193" y="166" text-anchor="middle">hair design</text></svg>'''
MARCA = 'DAJU<small>hair design</small>'
LD = '''<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HairSalon","name":"Daju Hair Design","telephone":"+55 27 99631-7759",
"address":{"@type":"PostalAddress","streetAddress":"R. Pôrto Alegre, 254, Lj 05, Itapuã","addressLocality":"Vila Velha","addressRegion":"ES","postalCode":"29101-680","addressCountry":"BR"},
"geo":{"@type":"GeoCoordinates","latitude":-20.349746,"longitude":-40.2896436},
"openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"09:00","closes":"19:00"},
"sameAs":["https://www.instagram.com/dajuhairdesign"]}
</script>'''

def pagina(arq, titulo, desc, corpo, final, tema):
    links = lambda: "\n".join(f'        <a href="{h}"{" aria-current=page" if h == arq else ""}>{n}</a>' for h, n in NAV)
    img, texto, href = final
    alvo = WA if href == "zap" else f'href="{href}"'
    rotulo = "" if href == "zap" else "<small>Próxima página</small>"
    html = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#745b42">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="{titulo}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{URL}{"" if arq == "index.html" else arq}">
<meta property="og:image" content="{URL}img/hero.jpg">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23745b42'/%3E%3Ctext x='16' y='23' font-family='Georgia' font-size='20' fill='%23fff' text-anchor='middle'%3ED%3C/text%3E%3C/svg%3E">
<link rel="preload" href="fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<script>{INTRO}</script>
<link rel="stylesheet" href="css/fontes.css?v={V}">
<link rel="stylesheet" href="css/style.css?v={V}">
<script type="speculationrules">{{"prefetch":[{{"where":{{"href_matches":"/*.html"}},"eagerness":"moderate"}}]}}</script>
{LD if arq in ("index.html", "contato.html") else ""}
</head>
<body data-tema="{tema}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<div class="abertura" aria-hidden="true">{LOGO}<i></i></div>

<header id="topo" data-tema="{tema}">
  <button id="abrir-menu" type="button" aria-label="Abrir menu"><i></i><i></i><i></i></button>
  <a class="marca" href="index.html" aria-label="Daju Hair Design, início">{MARCA}</a>
  <a class="agendar" {WA}>Agendar</a>
</header>

<dialog id="menu" aria-label="Menu" data-lenis-prevent>
  <div class="menu-topo">
    <button id="fechar-menu" type="button" aria-label="Fechar menu"></button>
    <span class="marca">{MARCA}</span>
    <a class="agendar" {WA}>Agendar</a>
  </div>
  <div class="menu-corpo">
    <div>
      <p class="menu-titulo">Menu</p>
      <nav aria-label="Principal">
        <a href="index.html"{" aria-current=page" if arq == "index.html" else ""}>Início</a>
{links()}
      </nav>
    </div>
    <ul id="menu-servicos"></ul>
  </div>
</dialog>

<main id="conteudo">
{corpo}
  <div id="fim">
  <footer data-tema="marrom" data-opaco>
    <div class="rodape">
      <nav aria-label="Rodapé">
{links()}
      </nav>
      <address>R. Pôrto Alegre, 254, Loja 05<br>Itapuã, Vila Velha, ES</address>
      <p>Terça a sábado, 9h às 19h<br><a href="tel:+5527996317759">(27) 99631-7759</a></p>
    </div>
    <p class="gigante" aria-hidden="true"><span>D</span><span>A</span><span>J</span><span>U</span></p>
    <div class="assina">
      <a href="https://www.instagram.com/dajuhairdesign" target="_blank" rel="noopener">Instagram</a>
      <span>© <span id="ano">2026</span> Daju Hair Design</span>
    </div>
  </footer>
  <section id="final" data-tema="noite" data-opaco>
    <img src="img/{img}" alt="" loading="lazy">
    <a {alvo}>{rotulo}{texto}</a>
  </section>
  </div>
</main>

<dialog id="ampliada" aria-label="Foto ampliada" data-lenis-prevent>
  <img src="img/hero.jpg" alt="">
  <p aria-live="polite"></p>
  <div><button id="anterior" type="button">Anterior</button><button id="proxima" type="button">Próxima</button><button id="fechar-foto" type="button">Fechar</button></div>
</dialog>

<script src="js/dados.js?v={V}"></script>
<script src="js/main.js?v={V}"></script>
<script src="js/lib/gsap.min.js"></script>
<script src="js/lib/ScrollTrigger.min.js"></script>
<script src="js/lib/lenis.min.js"></script>
<script src="js/animacoes.js?v={V}"></script>
</body>
</html>
'''
    open(f"site/{arq}", "w").write(html)

carta = lambda foto, nome, h: f'      <a href="servicos.html#{h}" draggable="false"><img src="img/{foto}.jpg" alt="" width="900" height="1200" draggable="false"><span>{nome}</span></a>'
INICIO = f'''  <section id="inicio" data-tema="marrom" data-opaco>
    <div class="palco">
      <img src="img/hero.jpg" alt="Juliana Diniz, a Daju, em retrato sobre fundo escuro" width="1328" height="1130" fetchpriority="high">
      <i class="veu"></i>
      <h1 data-titulo>Mais que um corte</h1>
      <div class="segundo">
        <p>É sobre você.</p>
      </div>
      <span class="role" aria-hidden="true">Role para explorar</span>
    </div>
  </section>

  <section id="destaques" data-tema="marrom" aria-label="Destaques">
    <div class="trilho">
{chr(10).join([carta("franja","Franjas","corte"),carta("loiro-perola","Loiros","cor"),carta("curto-ondulado","Curtos","corte"),carta("morena-iluminada-2","Iluminados","cor"),carta("black","Crespos","corte")])}
    </div>
  </section>

  <section id="arte" data-tema="marrom">
    <div class="palco">
      <div class="fios" aria-hidden="true">
        <img src="img/fio-1.webp" alt=""><img src="img/fio-2.webp" alt=""><img src="img/fio-3.webp" alt="">
        <img src="img/fio-4.webp" alt=""><img src="img/fio-5.webp" alt=""><img src="img/fio-6.webp" alt="">
      </div>
      <h2 data-palavras>A arte de ler cada cabelo</h2>
    </div>
  </section>

  <section id="recorte" data-tema="marrom" data-opaco aria-label="Especialidades">
    <div class="letreiro" aria-hidden="true"><div><span>Corte e cor</span><span>Visagismo</span><span>Corte e cor</span><span>Visagismo</span></div></div>
    <div class="figura">
      <img src="img/daju-recorte.webp" alt="Juliana Diniz sentada, com uma tesoura na mão" width="865" height="1334" loading="lazy">
      <a href="servicos.html#cor" style="left:80%;top:4%"><span>Cor</span></a>
      <a href="servicos.html#corte" style="left:69%;top:10.5%"><span>Franja</span></a>
      <a href="servicos.html#corte" style="left:62%;top:22%"><span>Corte</span></a>
      <a href="servicos.html#mentoria" style="left:47%;top:34%"><span>Mentoria</span></a>
    </div>
  </section>

  <section id="resumo-servicos" class="faixa" data-tema="creme">
    <h2 data-palavras>Corte, cor e tempo para você</h2>
    <div class="linhas" id="linhas-servicos"></div>
    <p class="mais"><a class="botao" {WA}>Agendar pelo WhatsApp</a><a class="botao vazado" href="servicos.html">Ver serviços e valores</a></p>
  </section>

  <section id="resumo-portfolio" data-tema="noite">
    <div class="mural" aria-hidden="true">
      <img src="img/loiro-perola.jpg" alt="" width="900" height="1200" loading="lazy">
      <img src="img/black.jpg" alt="" width="900" height="1200" loading="lazy">
      <img src="img/franja.jpg" alt="" width="900" height="1200" loading="lazy">
    </div>
    <div class="mural-texto">
      <h2 data-palavras>Uma exposição feita de fios</h2>
      <a class="botao" href="portfolio.html">Entrar no portfólio</a>
    </div>
  </section>

  <section id="sobre" data-tema="marrom" data-opaco data-ponto="fim">
    <div class="palco">
      <div class="expande"><img src="img/salao.jpg" alt="Cliente no salão conferindo o corte no espelho" width="1250" height="1500" loading="lazy"></div>
      <div class="cartao">
        <img src="img/corte-riso.jpg" alt="Cliente sorrindo durante o corte" width="900" height="1200" loading="lazy">
        <h2>Um lugar para ser quem você quiser</h2>
        <p>O atendimento começa pela escuta: como você vive, quanto tempo tem para arrumar o cabelo e como quer se ver no espelho. Só depois vem a tesoura.</p>
        <ul>
          <li>Atendimento individual</li>
          <li>Visagismo no corte e na cor</li>
          <li>Acolhe a comunidade LGBTQ+</li>
          <li>Entrada para cadeira de rodas</li>
        </ul>
      </div>
    </div>
  </section>

  <section id="resumo-avaliacao" class="faixa" data-tema="creme">
    <figure id="uma-avaliacao"></figure>
    <p class="mais"><a class="link" href="avaliacoes.html">5,0 no Google: ler avaliações</a><a class="link" href="equipe.html">Conhecer a Juliana</a></p>
  </section>
'''
SERVICOS = '''  <section class="capa capa-servicos" data-tema="creme">
    <h1 data-titulo>Serviços e valores</h1>
    <p data-sobe>O valor depende do comprimento, da textura e do que o seu cabelo precisa. Conte o que você quer e receba o valor pelo WhatsApp.</p>
    <nav class="atalhos" aria-label="Categorias" id="atalhos-servicos" data-sobe></nav>
  </section>
  <section id="servicos" class="faixa" data-tema="creme">
    <div id="lista-servicos"></div>
  </section>
  <section id="passos" class="faixa" data-tema="marrom">
    <h2 data-palavras>Como acontece</h2>
    <ol>
      <li><h3>Escuta</h3><p>Você conta como vive, o que gosta e quanto tempo tem para arrumar o cabelo.</p></li>
      <li><h3>Leitura</h3><p>Formato do rosto, tom de pele, caimento do fio e movimento natural.</p></li>
      <li><h3>Criação</h3><p>Só então vêm a tesoura e a cor, pensadas para funcionar também fora do salão.</p></li>
    </ol>
  </section>
'''
PORTFOLIO = '''  <section class="capa capa-portfolio" data-tema="noite">
    <div class="bruma" aria-hidden="true"><img src="img/fio-4.webp" alt=""><img src="img/fio-2.webp" alt=""><img src="img/fio-5.webp" alt=""></div>
    <h1 data-titulo>Portfólio</h1>
    <p data-sobe>Fio, luz e movimento. Cada cabelo é uma obra que só existe em uma pessoa.</p>
  </section>
  <section id="exposicao" data-tema="noite" aria-label="Exposição">
    <div class="palco"><div class="parede" id="parede"></div><i class="andamento" aria-hidden="true"></i></div>
  </section>
  <section id="indice" class="faixa" data-tema="creme">
    <header><h2 data-palavras>Índice das obras</h2>
    <div id="filtros" role="group" aria-label="Filtrar obras">
      <button type="button" data-tipo="todos" aria-pressed="true">Todas</button>
      <button type="button" data-tipo="corte" aria-pressed="false">Cortes</button>
      <button type="button" data-tipo="cor" aria-pressed="false">Cor</button>
      <button type="button" data-tipo="cachos" aria-pressed="false">Cachos e crespos</button>
    </div></header>
    <div class="linhas" id="lista-obras"></div>
    <p class="mais"><a class="link" href="https://www.instagram.com/dajuhairdesign" target="_blank" rel="noopener">Ver antes e depois no Instagram</a></p>
  </section>
'''
EQUIPE = '''  <section class="capa capa-equipe" data-tema="marrom" data-opaco>
    <div class="letreiro" aria-hidden="true"><div><span>Juliana Diniz</span><span>Daju</span><span>Juliana Diniz</span><span>Daju</span></div></div>
    <img src="img/daju-busto.webp" alt="Juliana Diniz, a Daju, com a mão tatuada junto ao rosto">
    <h1 data-titulo>Quem cuida do seu cabelo</h1>
  </section>
  <section id="equipe" class="faixa" data-tema="creme">
    <div id="lista-equipe"></div>
    <dl>
      <div><dt>início da carreira</dt><dd>2007</dd></div>
      <div><dt>cortes realizados</dt><dd>+<b data-conta="22">22</b> mil</dd></div>
      <div><dt>no Google, em 54 avaliações</dt><dd>5,0</dd></div>
    </dl>
  </section>
  <section id="manifesto" class="faixa" data-tema="noite">
    <p data-acende>Antes da técnica vem a escuta. O corte certo não sai de uma fórmula: nasce do rosto, do fio e da vida de quem senta na cadeira.</p>
    <a class="botao" data-zap="Olá! Vim pelo site e queria saber mais sobre a mentoria para profissionais." href="https://wa.me/5527996317759">Sou profissional e quero mentoria</a>
  </section>
'''
AVALIACOES = '''  <section class="capa capa-avaliacoes" data-tema="creme">
    <h1><span class="so-leitor">Avaliações: nota </span><span data-titulo>5,0</span></h1>
    <div data-sobe>
      <p>Nota média de 54 avaliações no Google, consultada em dezembro de 2026.</p>
      <ul class="notas">
        <li><span>5 estrelas</span><i style="--n:53"></i><b>53</b></li>
        <li><span>4 estrelas</span><i style="--n:1"></i><b>1</b></li>
        <li><span>3 ou menos</span><i style="--n:0"></i><b>0</b></li>
      </ul>
    </div>
  </section>
  <section id="vozes" data-tema="marrom" aria-label="O que as clientes dizem"></section>
  <section id="convite" class="faixa" data-tema="noite">
    <h2 data-palavras>Já passou pela cadeira da Daju?</h2>
    <a class="botao" href="https://maps.app.goo.gl/oovSedxrHBrZJxDq8" target="_blank" rel="noopener">Ler ou avaliar no Google</a>
  </section>
'''
DUVIDAS = f'''  <section id="duvidas" class="faixa" data-tema="marrom">
    <div class="lado">
      <h1 data-titulo>Dúvidas frequentes</h1>
      <nav class="atalhos" id="atalhos-duvidas" aria-label="Assuntos" data-sobe></nav>
      <p data-sobe>Não achou sua resposta?<br><a class="link" data-zap="Olá! Vim pelo site e tenho uma dúvida." href="https://wa.me/5527996317759">Pergunte pelo WhatsApp</a></p>
    </div>
    <div id="lista-duvidas"></div>
  </section>
'''
CONTATO = '''  <section class="capa capa-contato" data-tema="noite">
    <h1 data-titulo>Vamos conversar</h1>
    <a class="fone" data-sobe data-zap="Olá! Vim pelo site e queria agendar um horário." href="https://wa.me/5527996317759">27 99631 7759</a>
  </section>
  <section id="montar" class="faixa" data-tema="creme">
    <h2 data-palavras>Monte seu pedido</h2>
    <form id="pedido">
      <label for="p-nome">Meu nome é<input id="p-nome" name="nome" autocomplete="given-name" placeholder="seu nome"></label>
      <label for="p-servico">e quero<select id="p-servico" name="servico"></select></label>
      <label for="p-dia">de preferência<select id="p-dia" name="dia"><option value="">em qualquer dia</option><option>na terça</option><option>na quarta</option><option>na quinta</option><option>na sexta</option><option>no sábado</option></select></label>
      <label for="p-hora">no período<select id="p-hora" name="hora"><option value="">que tiver vaga</option><option>da manhã</option><option>da tarde</option></select></label>
      <div><button class="botao" type="submit">Abrir no WhatsApp</button><p>Nada é enviado ou guardado pelo site: a mensagem abre no seu WhatsApp para você conferir.</p></div>
    </form>
  </section>
  <section id="contato" data-tema="marrom" data-opaco>
    <div>
      <h2 data-palavras>Venha nos visitar</h2>
      <address>R. Pôrto Alegre, 254, Loja 05<br>Itapuã, Vila Velha, ES<br>CEP 29101-680</address>
      <table>
        <caption>Horário de funcionamento</caption>
        <tr data-dias="Tue Wed Thu Fri Sat"><th scope="row">Terça a sábado</th><td>9h às 19h</td></tr>
        <tr data-dias="Sun Mon"><th scope="row">Domingo e segunda</th><td>Fechado</td></tr>
      </table>
      <p>Vem de carro? Pergunte sobre estacionamento ao agendar.</p>
      <p class="botoes">
        <a class="botao" href="https://www.google.com/maps/dir/?api=1&amp;destination=Daju+hair+design+Vila+Velha" target="_blank" rel="noopener">Como chegar</a>
        <a class="botao vazado" href="https://www.instagram.com/dajuhairdesign" target="_blank" rel="noopener">Instagram</a>
      </p>
    </div>
    <div class="mapa"><iframe title="Mapa com a localização do salão" src="https://maps.google.com/maps?q=Daju%20hair%20design%2C%20R.%20Porto%20Alegre%2C%20254%2C%20Vila%20Velha&amp;z=16&amp;hl=pt-BR&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </section>
'''
D = "Daju Hair Design"
pagina("index.html", f"{D} | Corte e cor em Itapuã, Vila Velha", "Corte com visagismo, loiros, morena iluminada e cabelos cacheados em Itapuã, Vila Velha (ES). Nota 5,0 no Google. Agende pelo WhatsApp.", INICIO, ("hero.jpg", "Agende seu horário", "zap"), "marrom")
pagina("servicos.html", f"Serviços e valores | {D}", "Cortes, franjas, loiros, morena iluminada e mentoria no Daju Hair Design, em Vila Velha (ES).", SERVICOS, ("loiro-perola.jpg", "Portfólio", "portfolio.html"), "creme")
pagina("portfolio.html", f"Portfólio | {D}", "Exposição de cortes e cores criados por Juliana Diniz, a Daju, em Vila Velha (ES).", PORTFOLIO, ("hero.jpg", "Equipe", "equipe.html"), "noite")
pagina("equipe.html", f"Equipe | {D}", "Conheça Juliana Diniz, a Daju: hair designer e visagista desde 2007, com mais de 22 mil cortes.", EQUIPE, ("corte-longo.jpg", "Avaliações", "avaliacoes.html"), "marrom")
pagina("avaliacoes.html", f"Avaliações | {D}", "Nota 5,0 no Google em 54 avaliações. Veja o que as clientes dizem do Daju Hair Design.", AVALIACOES, ("salao.jpg", "Dúvidas", "duvidas.html"), "creme")
pagina("duvidas.html", f"Dúvidas frequentes | {D}", "Agendamento, valores, cuidados com o cabelo e visita ao Daju Hair Design, em Vila Velha (ES).", DUVIDAS, ("franja.jpg", "Contato", "contato.html"), "marrom")
pagina("contato.html", f"Contato | {D}", "WhatsApp (27) 99631-7759. R. Pôrto Alegre, 254, Loja 05, Itapuã, Vila Velha (ES). Terça a sábado, 9h às 19h.", CONTATO, ("hero.jpg", "Agende seu horário", "zap"), "noite")
print("7 páginas geradas")
