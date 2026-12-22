{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const zap = msg => `https://wa.me/${SALAO.whatsapp}?text=${encodeURIComponent(msg)}`;
  const por = (sel, html) => { const e = $(sel); if (e) e.innerHTML = html(); return e; };
  const seta = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8"/></svg>';
  const via = p => p.replace(/index\.html$/, "");
  const avisa = n => dispatchEvent(new Event(n));

  $$("[data-zap]").forEach(a => { a.href = zap(a.dataset.zap); a.target = "_blank"; a.rel = "noopener"; });

  // Serviços
  const valor = i => i.preco == null ? "Consultar valor"
    : (i.aPartir ? "a partir de " : "") + i.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: i.preco % 1 ? 2 : 0 });
  const pergunta = i => i.preco == null
    ? `Olá! Vim pelo site e queria saber o valor e os horários para: ${i.nome}.`
    : `Olá! Vim pelo site e queria agendar: ${i.nome}.`;
  por("#lista-servicos", () => SALAO.servicos.map(g => `
    <article class="grupo" id="${esc(g.id)}">
      <div class="revela"><img src="${esc(g.foto)}" alt="${esc(g.alt)}" width="900" height="1200" loading="lazy"></div>
      <div>
        <h2>${esc(g.grupo)}</h2>
        <ul>${g.itens.map(i => `
          <li>
            <div><h3>${esc(i.nome)}</h3><p>${esc(i.desc)}</p></div>
            <div class="acao">
              <span>${esc(valor(i))}${i.duracao ? ` · ${esc(i.duracao)}` : ""}</span>
              <a href="${esc(zap(pergunta(i)))}" target="_blank" rel="noopener" aria-label="Agendar ${esc(i.nome)} pelo WhatsApp">Agendar</a>
            </div>
          </li>`).join("")}</ul>
      </div>
    </article>`).join(""));
  por("#atalhos-servicos", () => SALAO.servicos.map(g => `<a href="#${esc(g.id)}">${esc(g.grupo)}</a>`).join(""));
  por("#linhas-servicos", () => SALAO.servicos.map(g => `
    <a href="servicos.html#${esc(g.id)}" data-foto="${esc(g.foto)}"><strong>${esc(g.grupo)}</strong><span>${g.itens.map(i => esc(i.nome)).join(", ")}</span>${seta}</a>`).join(""));

  // Equipe
  por("#lista-equipe", () => SALAO.equipe.map(p => `
    <article class="pessoa">
      <div class="revela"><img src="${esc(p.foto)}" alt="Retrato de ${esc(p.nome)}" width="455" height="700" loading="lazy"></div>
      <div><h2>${esc(p.nome)}</h2><p class="funcao">${esc(p.funcao)}</p><p>${esc(p.bio)}</p>
      <a class="link" href="https://www.instagram.com/${esc(p.instagram)}" target="_blank" rel="noopener">@${esc(p.instagram)}</a></div>
    </article>`).join(""));

  // Avaliações
  por("#vozes", () => SALAO.avaliacoes.map(a => `<figure><blockquote data-acende>${esc(a.texto)}</blockquote><figcaption>${esc(a.nome)}</figcaption></figure>`).join(""));
  por("#uma-avaliacao", () => { const a = SALAO.avaliacoes[0]; return `<blockquote data-acende>${esc(a.texto)}</blockquote><figcaption>${esc(a.nome)}</figcaption>`; });

  // Dúvidas
  const ancora = t => "d-" + t.normalize("NFD").replace(/[^a-zA-Z]+/g, "").toLowerCase();
  por("#atalhos-duvidas", () => SALAO.duvidas.map(g => `<a href="#${ancora(g.grupo)}">${esc(g.grupo)}</a>`).join(""));
  por("#lista-duvidas", () => SALAO.duvidas.map((g, n) => `
    <section id="${ancora(g.grupo)}"><h2>${esc(g.grupo)}</h2>
    ${g.itens.map((q, k) => `<details${n + k ? "" : " open"}><summary>${esc(q.p)}</summary><div><p>${esc(q.r)}</p></div></details>`).join("")}</section>`).join(""));

  // Foto ampliada
  const caixa = $("#ampliada");
  let visiveis = SALAO.portfolio, atual = 0;
  const mostrar = n => {
    atual = (n + visiveis.length) % visiveis.length;
    const f = visiveis[atual];
    $("img", caixa).src = f.foto; $("img", caixa).alt = f.titulo;
    $("p", caixa).textContent = `${f.titulo} (${atual + 1} de ${visiveis.length})`;
  };
  const ampliar = (lista, n) => { visiveis = lista; mostrar(n); caixa.showModal(); avisa("trava"); };
  $("#anterior").addEventListener("click", () => mostrar(atual - 1));
  $("#proxima").addEventListener("click", () => mostrar(atual + 1));
  $("#fechar-foto").addEventListener("click", () => caixa.close());
  caixa.addEventListener("click", e => { if (e.target === caixa) caixa.close(); });
  caixa.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") mostrar(atual - 1);
    if (e.key === "ArrowRight") mostrar(atual + 1);
  });

  // Portfólio: exposição e índice
  const nomes = { corte: "Corte", cor: "Cor", cachos: "Cachos e crespos" };
  const tecnica = f => f.tipo.map(t => nomes[t]).join(", ");
  const entre = { 2: '<b class="palavra">fio</b>', 5: '<b class="palavra">luz</b><img class="textura" src="img/fio-3.webp" alt="">', 8: '<b class="palavra">movimento</b>' };
  const parede = por("#parede", () => SALAO.portfolio.map((f, n) => `
    ${entre[n] ? `<div class="entre" aria-hidden="true">${entre[n]}</div>` : ""}
    <figure class="obra"><button type="button" data-n="${n}" aria-label="Ampliar: ${esc(f.titulo)}"><img src="${esc(f.foto)}" alt="" width="900" height="1200" draggable="false"></button>
    <figcaption><strong>${esc(f.titulo)}</strong><em>${esc(f.legenda || "")}</em><span>${esc(tecnica(f))}</span></figcaption></figure>`).join(""));
  parede?.addEventListener("click", e => { const b = e.target.closest("button"); if (b) ampliar(SALAO.portfolio, +b.dataset.n); });
  const obras = $("#lista-obras");
  if (obras) {
    let lista = SALAO.portfolio;
    const listar = tipo => {
      lista = tipo === "todos" ? SALAO.portfolio : SALAO.portfolio.filter(f => f.tipo.includes(tipo));
      obras.innerHTML = lista.map((f, n) => `<button type="button" data-n="${n}" data-foto="${esc(f.foto)}"><img src="${esc(f.foto)}" alt="" width="900" height="1200" loading="lazy"><strong>${esc(f.titulo)}</strong><span>${esc(tecnica(f))}</span>${seta}</button>`).join("");
      avisa("lista");
    };
    listar("todos");
    obras.addEventListener("click", e => { const b = e.target.closest("button"); if (b) ampliar(lista, +b.dataset.n); });
    $$("#filtros button").forEach(b => b.addEventListener("click", () => {
      $$("#filtros button").forEach(x => x.setAttribute("aria-pressed", x === b));
      listar(b.dataset.tipo);
    }));
  }

  // Contato: monta a mensagem do WhatsApp
  const pedido = $("#pedido");
  if (pedido) {
    por("#p-servico", () => SALAO.servicos.map(g => `<optgroup label="${esc(g.grupo)}">${g.itens.map(i => `<option>${esc(i.nome)}</option>`).join("")}</optgroup>`).join(""));
    pedido.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(pedido), nome = d.get("nome").trim();
      const quando = [d.get("dia"), d.get("hora") && `no período ${d.get("hora")}`].filter(Boolean).join(", ");
      open(zap(`Olá! ${nome ? `Meu nome é ${nome}. ` : ""}Vim pelo site e tenho interesse em: ${d.get("servico")}.${quando ? ` Prefiro ${quando}.` : ""}`), "_blank", "noopener");
    });
    const mapa = $(".mapa"); // só captura a rolagem depois de um clique
    mapa.addEventListener("click", () => mapa.classList.add("ativo"));
    mapa.addEventListener("mouseleave", () => mapa.classList.remove("ativo"));
    const dia = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "America/Sao_Paulo" }).format(new Date());
    $(`[data-dias~="${dia}"]`)?.classList.add("hoje");
  }

  // Menu em tela cheia
  const menu = $("#menu");
  let n = 0;
  $("#menu-servicos").innerHTML = SALAO.servicos.flatMap(g => g.itens.map(i => `
    <li style="--i:${n}"><a href="servicos.html#${esc(g.id)}"><small>${String(++n).padStart(3, "0")}</small><span>${esc(i.nome)}</span><em>${esc(g.grupo)}</em>${seta}</a></li>`)).join("");
  const fecharMenu = () => {
    if (!menu.open || menu.classList.contains("fechando")) return;
    menu.classList.add("fechando");
    setTimeout(() => { menu.close(); menu.classList.remove("fechando"); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 520);
  };
  $("#abrir-menu").addEventListener("click", () => { menu.showModal(); avisa("trava"); });
  $("#fechar-menu").addEventListener("click", fecharMenu);
  menu.addEventListener("cancel", e => { e.preventDefault(); fecharMenu(); });
  addEventListener("fecha-menu", fecharMenu);
  $$("a", menu).forEach(a => a.addEventListener("click", () => { if (via(a.pathname) === via(location.pathname)) fecharMenu(); }));
  [menu, caixa].forEach(d => d.addEventListener("close", () => avisa("destrava")));

  $("#ano").textContent = new Date().getFullYear();
}
