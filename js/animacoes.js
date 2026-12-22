/* Movimento do site: abertura, rolagem com inércia e cenas ligadas à rolagem.
   Se as bibliotecas falharem, ou se a pessoa pedir menos movimento, o site segue legível sem isto. */
{
  const raiz = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;

  const via = p => p.replace(/index\.html$/, "");
  const cada = (s, f) => { const e = $(s); if (e) f(e); };

  /* ---------- Cor de fundo e do cabeçalho conforme a seção ---------- */
  const cenas = $$("[data-tema]", $("main"));
  const naLinha = y => cenas.find(c => { const r = c.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
  const pintar = () => {
    const meio = naLinha(innerHeight * .55), alto = naLinha(36);
    if (meio) document.body.dataset.tema = meio.dataset.tema;
    if (alto) { $("#topo").dataset.tema = "opaco" in alto.dataset ? alto.dataset.tema : document.body.dataset.tema; $("#topo").dataset.cena = alto.id; }
  };
  addEventListener("scroll", pintar, { passive: true });
  addEventListener("resize", pintar);
  pintar();

  /* ---------- Carrossel infinito em arco ---------- */
  cada(".trilho", trilho => {
    const originais = $$("a", trilho);
    for (let k = 0; k < 2; k++) originais.forEach(a => {
      const c = a.cloneNode(true); c.tabIndex = -1; c.setAttribute("aria-hidden", "true"); trilho.append(c);
    });
    const itens = $$("a", trilho), fotos = itens.map(a => $("img", a));
    trilho.classList.add("vivo");
    let largura, passo, total, vista, x = 0, vel = 0, segura = false, ultimo = 0, inicio = 0, andou = 0, visivel = false, quadro = 0;
    const medir = () => {
      vista = trilho.clientWidth; largura = itens[0].offsetWidth;
      passo = largura + Math.max(16, vista * .02); total = passo * itens.length; desenhar();
    };
    const desenhar = () => itens.forEach((a, i) => {
      const p = ((i * passo + x) % total + total * 1.5) % total - total / 2;
      const g = p / (vista + largura);
      a.style.transform = `translate3d(${p}px,${g * largura * .6}px,0) rotate(${g * 8}deg)`;
      a.style.visibility = Math.abs(g) > .75 ? "hidden" : "visible";
      fotos[i].style.transform = `translate3d(${-Math.min(1, Math.max(0, g + .5)) * 28}%,0,0)`;
    });
    const rodar = () => {
      if (!segura) { x += vel; vel *= .95; if (Math.abs(vel) < .02) vel = 0; }
      desenhar();
      quadro = visivel && (vel || segura) ? requestAnimationFrame(rodar) : 0;
    };
    const acordar = () => { if (!quadro) quadro = requestAnimationFrame(rodar); };
    trilho.addEventListener("pointerdown", e => { if (e.button) return; segura = true; inicio = ultimo = e.clientX; andou = 0; vel = 0; });
    addEventListener("pointermove", e => {
      if (!segura) return;
      const d = e.clientX - ultimo; ultimo = e.clientX; x += d; vel = d; andou = Math.max(andou, Math.abs(e.clientX - inicio));
      if (andou > 6) trilho.classList.add("arrasta");
      acordar();
    });
    const soltar = () => { if (segura) { segura = false; trilho.classList.remove("arrasta"); acordar(); } };
    addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
    trilho.addEventListener("click", e => { if (andou > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    trilho.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); e.stopPropagation(); vel = -e.deltaX * .35; acordar(); }
    }, { passive: false });
    originais.forEach((a, i) => a.addEventListener("focus", () => { if (a.matches(":focus-visible")) { x = -i * passo; desenhar(); } }));
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { rootMargin: "20%" }).observe(trilho);
    // A rolagem da página também empurra o carrossel de leve
    let y = scrollY;
    addEventListener("scroll", () => { const d = scrollY - y; y = scrollY; if (visivel && !segura && !calmo) { x -= d * .22; if (!quadro) desenhar(); } }, { passive: true });
    addEventListener("resize", medir);
    medir();
  });

  /* ---------- Foto que acompanha o cursor nas listas ---------- */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && $(".linhas")) {
    const moldura = document.createElement("div");
    moldura.className = "espia"; moldura.setAttribute("aria-hidden", "true"); moldura.innerHTML = "<img alt=''>";
    document.body.append(moldura);
    let x = 0, y = 0, ax = 0, ay = 0, q = 0;
    const seguir = () => {
      ax += (x - ax) * (calmo ? 1 : .13); ay += (y - ay) * (calmo ? 1 : .13);
      moldura.style.transform = `translate3d(${ax}px,${ay}px,0) rotate(${Math.max(-9, Math.min(9, (x - ax) * .05))}deg)`;
      q = moldura.classList.contains("on") || Math.abs(x - ax) > .5 ? requestAnimationFrame(seguir) : 0;
    };
    document.addEventListener("pointermove", e => {
      const linha = e.target.closest?.("[data-foto]");
      x = e.clientX; y = e.clientY;
      if (linha) {
        const img = $("img", moldura);
        if (img.getAttribute("src") !== linha.dataset.foto) img.src = linha.dataset.foto;
        if (!moldura.classList.contains("on") && !q) { ax = x; ay = y; }
      }
      moldura.classList.toggle("on", !!linha);
      if (linha && !q) q = requestAnimationFrame(seguir);
    }, { passive: true });
    addEventListener("scroll", () => { if (!document.elementFromPoint(x, y)?.closest("[data-foto]")) moldura.classList.remove("on"); }, { passive: true });
  }

  if (calmo || !window.gsap || !window.ScrollTrigger) {
    raiz.classList.add("parado");
  } else {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    raiz.classList.add("animado");

    /* ---------- Rolagem com inércia ---------- */
    let lenis = null;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.5, easing: t => t === 1 ? 1 : 1 - 2 ** (-10 * t) });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    addEventListener("trava", () => lenis?.stop());
    addEventListener("destrava", () => lenis?.start());
    const altura = alvo => alvo.id === "inicio" ? 0 : alvo.getBoundingClientRect().top + scrollY
      + (alvo.dataset.ponto ? alvo.offsetHeight - innerHeight : 0) - (alvo.closest("#lista-duvidas,#lista-servicos") ? 100 : 0);

    /* ---------- Links: âncoras deslizam, páginas trocam sob a cortina ---------- */
    const cortina = $(".abertura");
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return;
      const doMenu = !!a.closest("#menu");
      if (via(a.pathname) === via(location.pathname)) {
        const alvo = a.hash ? document.getElementById(a.hash.slice(1)) : document.body;
        if (!alvo || !lenis) return;
        e.preventDefault();
        lenis.start();
        lenis.scrollTo(a.hash ? altura(alvo) : 0, doMenu ? { immediate: true, force: true } : { duration: 1.8, force: true });
        history.replaceState(null, "", a.hash || location.pathname);
        if (alvo.id === "conteudo") { alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); }
        return;
      }
      e.preventDefault();
      lenis?.stop();
      const ir = () => { try { sessionStorage.setItem("cortina", "1"); } catch {} location.href = a.href; };
      if (doMenu) { $("#menu").classList.add("saindo"); setTimeout(ir, 480); return; }
      gsap.killTweensOf(cortina);
      gsap.set(cortina, { display: "grid", yPercent: 100 });
      gsap.set(".abertura i", { scaleX: 0 });
      gsap.to(cortina, { yPercent: 0, duration: .75, ease: "power4.inOut" });
      setTimeout(ir, 780);
    });
    // Voltar do navegador: a página guardada reaparece sem a cortina
    addEventListener("pageshow", e => { if (e.persisted) { gsap.set(cortina, { display: "none" }); const m = $("#menu"); m.classList.remove("saindo"); if (m.open) m.close(); lenis?.start(); } });

    /* ---------- Textos que sobem palavra por palavra ---------- */
    const dividir = el => {
      const palavras = el.textContent.trim().split(/\s+/);
      el.replaceChildren(...palavras.flatMap((p, i) => {
        const fora = document.createElement("span"), dentro = document.createElement("span");
        fora.className = "pal"; dentro.textContent = p; fora.append(dentro);
        return i ? [" ", fora] : [fora];
      }));
      return $$(".pal>span", el);
    };
    const titulos = $$("[data-titulo]").flatMap(dividir);
    $$("[data-palavras]").forEach(el => gsap.from(dividir(el), {
      yPercent: 115, duration: 1.2, ease: "power4.out", stagger: .055,
      scrollTrigger: { trigger: el, start: "top 88%" }
    }));
    $$("[data-acende]").forEach(el => gsap.fromTo(dividir(el), { opacity: .16 }, {
      opacity: 1, ease: "none", stagger: .1,
      scrollTrigger: { trigger: el, start: "top 82%", end: "center 42%", scrub: true }
    }));

    /* ---------- Abertura ---------- */
    const completa = document.documentElement.classList.contains("intro");
    const noInicio = !!$("#inicio");
    const entrada = gsap.timeline({ paused: true })
      .from(titulos, { yPercent: 115, duration: 1.3, ease: "power4.out", stagger: .08 }, .6)
      .from(["#topo", ...$$(".role")], { autoAlpha: 0, duration: .9, clearProps: "all" }, .9);
    if (!completa) entrada.to(cortina, { yPercent: -100, duration: 1.1, ease: "power4.inOut" }, 0).set(cortina, { display: "none" }, 1.1);
    const grande = $("#inicio .palco>img,.capa-equipe>img");
    if (grande) entrada.from(grande, { scale: 1.2, transformOrigin: "50% 100%", duration: 2, ease: "power3.out" }, .2);
    const subir = $$("[data-sobe]");
    if (subir.length) entrada.from(subir, { y: 46, opacity: 0, duration: 1.1, ease: "power3.out", stagger: .12, clearProps: "transform,opacity" }, .9);
    let abriu = false;
    const abrir = () => {
      if (abriu) return;
      abriu = true; lenis?.start(); ScrollTrigger.refresh();
      const alvo = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (alvo) lenis ? lenis.scrollTo(altura(alvo), { immediate: true, force: true }) : scrollTo(0, altura(alvo));
      entrada.play();
    };
    lenis?.stop();
    if (!completa) { gsap.set(".abertura i", { scaleX: 0 }); setTimeout(abrir, 260); }
    else {
      /* Duas mechas sobem, balançam e viram o traço do A e a curva do J; as outras letras nascem em volta. */
      const [mechaA, mechaJ] = $$(".desenho .mecha"), [esq, dir] = $$(".desenho .perna");
      const reta = mechaA.getAttribute("d"), curva = mechaJ.getAttribute("d");
      const onda = ["M123 70C140 48 158 82 177 58", "M124 57C142 78 160 46 176 68"];
      const cacho = ["M264 66C268 92 250 106 238 97C226 90 222 98 212 88", "M260 76C258 88 254 96 242 102C230 107 219 88 222 78"];
      const tracos = [".desenho .tronco", ".desenho .haste"];
      const barriga = $(".desenho .barriga"), laco = $(".desenho .u path");
      const dFim = barriga.getAttribute("d"), uFim = laco.getAttribute("d");
      gsap.set(barriga, { opacity: 0, y: 34, attr: { d: "M66 28H66C76 36 62 44 69 52C76 60 62 68 68 78H68" } });
      gsap.set(laco, { opacity: 0, y: 34, attr: { d: "M314 94V94C322 82 334 108 346 98C358 88 368 106 378 92V92" } });
      gsap.set(tracos, { strokeDasharray: "1 1.1", strokeDashoffset: 1.05 });
      gsap.set(".desenho .haste", { attr: { d: "M262 0V72" } });
      gsap.set([esq, dir], { attr: { x2: 150, y2: 0 }, autoAlpha: 0 });
      gsap.set(".desenho .d", { x: -52 }); gsap.set(".desenho .a", { x: -34 }); gsap.set(".desenho .j", { x: 34 }); gsap.set(".desenho .u", { x: 52 });
      gsap.set(".desenho text", { opacity: 0, y: 26 });
      $(".desenho").classList.add("pronto");

      const logo = gsap.timeline()
        .fromTo([mechaA, mechaJ], { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: "power3.inOut", stagger: .05 }, 0);
      [[mechaA, onda, reta, 0], [mechaJ, cacho, curva, .05]].forEach(([m, vai, fim, k]) => logo
        .fromTo(m, { attr: { d: vai[0] } }, { attr: { d: vai[1] }, duration: .5, ease: "sine.inOut" }, .25 + k)
        .to(m, { attr: { d: vai[0] }, duration: .4, ease: "sine.inOut" }, .75 + k)
        .to(m, { attr: { d: fim }, duration: .6, ease: "power3.out" }, 1.15 + k)
        .to(m, { keyframes: { y: [0, 14, 0] }, duration: .6, ease: "sine.inOut" }, .8 + k));
      logo
        .set([esq, dir], { autoAlpha: 1 }, 1.2)
        .to(esq, { attr: { x2: 110, y2: 100 }, duration: 1, ease: "power3.inOut" }, 1.2)
        .to(dir, { attr: { x2: 190, y2: 100 }, duration: 1, ease: "power3.inOut" }, 1.32)
        .to(".desenho .haste", { strokeDashoffset: 0, autoRound: false, duration: .9, ease: "power3.inOut" }, 1.6)
        .to(".desenho g", { x: 0, duration: 1.1, ease: "power3.inOut" }, 2.1)
        // D: uma mecha solta sobe, abre em arco e estica as pontas até encontrar a haste, que desce ao mesmo tempo
        .to(barriga, { y: 0, opacity: 1, duration: .6, ease: "power2.out" }, 1.7)
        .to(barriga, { attr: { d: "M56 12H56C68 20 75 34 74 50C73 66 67 80 55 89H55" }, duration: .6, ease: "sine.inOut" }, 1.9)
        .to(barriga, { attr: { d: "M26 0H34C60 1 75 22 75 50C75 78 60 98 36 100H32" }, duration: .4, ease: "sine.in" }, 2.5)
        .to(barriga, { attr: { d: "M4 0H31C62 0 77 22 77 50C77 78 62 100 31 100H4" }, duration: .4, ease: "sine.out" }, 2.9)
        .to(barriga, { attr: { d: dFim }, duration: .45, ease: "sine.inOut" }, 3.3)
        .to(".desenho .tronco", { strokeDashoffset: 0, autoRound: false, duration: .85, ease: "power2.inOut" }, 2.4)
        // U: uma mecha solta sobe, encaixa na base e ergue as pontas, primeiro a esquerda
        .to(laco, { y: 0, opacity: 1, duration: .6, ease: "power2.out" }, 1.85)
        .to(laco, { attr: { d: "M311 72V76C313 92 328 103 346 100C364 97 376 104 381 88V86" }, duration: .55, ease: "sine.inOut" }, 2.05)
        .to(laco, { attr: { d: "M313 14V62C312 88 327 101 346 100C366 99 379 90 381 70V50" }, duration: .45, ease: "sine.in" }, 2.6)
        .to(laco, { attr: { d: "M311 -5V62C311 86 326 100 346 100C366 100 381 86 381 62V-4" }, duration: .45, ease: "sine.out" }, 3.05)
        .to(laco, { attr: { d: uFim }, duration: .4, ease: "sine.inOut" }, 3.5)
        .to(".desenho text", { opacity: 1, y: 0, duration: .9, ease: "power3.out" }, 2.9);

      // Barra: arranca, quase para no meio e volta a correr
      const passo = gsap.timeline()
        .fromTo(".abertura i", { scaleX: 0 }, { scaleX: .55, duration: 2.2, ease: "power2.out" })
        .to(".abertura i", { scaleX: 1, duration: 3.2, ease: "power1.inOut" }, 2);

      const intro = gsap.timeline()
        .add(logo, 0).add(passo, 0)
        .addLabel("sai", 5.3)
        .to(".abertura i", { yPercent: 100, duration: .5, ease: "power3.in" }, "sai")
        .to(".desenho", { y: -80, duration: .5, ease: "power3.in" }, "sai+=.3")
        .to(".desenho", { opacity: 0, duration: .3, ease: "power3.in" }, "sai+=.5")
        .add(() => { abrir(); if (noInicio) entrada.progress(1); }, "sai+=.8")
        .to(cortina, { opacity: 0, duration: .45, ease: "power3.inOut" }, "sai+=.82")
        .set(cortina, { display: "none", opacity: 1 })
        .set(".desenho", { y: 0, opacity: 1 }).set(".abertura i", { yPercent: 0, scaleX: 0 });
      // Quem não quer esperar: um clique ou uma tecla adianta a saída
      const adiantar = () => { if (intro.time() < intro.labels.sai) intro.tweenTo("sai", { duration: .5, onComplete: () => intro.play() }); };
      cortina.addEventListener("click", adiantar, { once: true });
      addEventListener("keydown", adiantar, { once: true });
      setTimeout(() => { if (intro.progress() < 1) { intro.progress(1); entrada.progress(1); } }, 11000);
    }
    // Se a aba estiver em segundo plano, não prende ninguém na abertura
    if (!completa) setTimeout(() => { if (cortina.style.display !== "none" && entrada.progress() < 1) { abrir(); entrada.progress(1); } }, 6000);

    /* ---------- Início: a foto se dissolve no marrom ---------- */
    const cena = (alvo, fim = "bottom bottom") => ({ trigger: alvo, start: "top top", end: fim, scrub: true });
    if ($("#inicio")) gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: cena("#inicio") })
      .to("h1", { yPercent: -260, autoAlpha: 0, duration: .4 }, 0)
      .to(".role", { opacity: 0, duration: .12 }, 0)
      .fromTo("#inicio .palco>img", { yPercent: 0 }, { yPercent: -9, duration: 1 }, 0)
      .fromTo(".segundo", { y: 140, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .28 }, .26)
      .to(".segundo", { y: -160, autoAlpha: 0, duration: .26 }, .74)
      .fromTo(".veu", { opacity: 0 }, { opacity: 1, duration: .42 }, .58);

    if ($("#inicio")) {
    /* ---------- Carrossel entra em leque ---------- */
    gsap.from(".trilho", { y: 160, rotate: -4, ease: "none", scrollTrigger: { trigger: "#destaques", start: "top bottom", end: "center center", scrub: true } });

    /* ---------- Fios subindo atrás do título ---------- */
    const fios = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#arte", start: "top 60%", end: "bottom bottom", scrub: true } });
    [[0, .62], [.1, .72], [.2, .62], [.32, .68], [.42, .58], [.36, .74]].forEach(([em, dur], i) => {
      fios.fromTo($$(".fios img")[i], { y: () => innerHeight * 1.05 }, { y: () => -innerHeight * .75, duration: dur }, em);
    });

    /* ---------- Recorte ---------- */
    gsap.from(".figura", { yPercent: 16, ease: "none", scrollTrigger: { trigger: "#recorte", start: "top bottom", end: "top top", scrub: true } });
    gsap.from(".figura a", { scale: 0, duration: .7, ease: "back.out(2)", stagger: .12, scrollTrigger: { trigger: "#recorte", start: "top 35%" } });
    }

    /* ---------- Fotos reveladas de baixo para cima ---------- */
    $$(".revela").forEach(q => {
      const foto = $("img", q);
      gsap.from(q, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut", scrollTrigger: { trigger: q.parentElement, start: "top 78%" } });
      gsap.fromTo(foto, { scale: 1.22, yPercent: -5 }, { scale: 1.06, yPercent: 3, ease: "none", scrollTrigger: { trigger: q.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $$(".grupo li,details,#passos li,#pedido label,.linhas>a").forEach(li => {
      gsap.from(li, { y: 44, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: li, start: "top 94%" } });
    });

    /* ---------- Mural do início ---------- */
    $$(".mural img").forEach((img, i) => gsap.fromTo(img, { y: [180, 420, 300][i] }, { y: [-160, -260, -80][i], ease: "none", scrollTrigger: { trigger: "#resumo-portfolio", start: "top bottom", end: "bottom top", scrub: true } }));

    /* ---------- Portfólio: exposição na horizontal ---------- */
    $$(".bruma img").forEach((img, i) => gsap.to(img, { y: [-260, -120, -380][i], ease: "none", scrollTrigger: { trigger: ".capa-portfolio", start: "top top", end: "bottom top", scrub: true } }));
    cada(".capa-portfolio", capa => {
      const levar = $$(".bruma img").map((img, i) => gsap.quickTo(img, "x", { duration: 1.4 + i * .4, ease: "power3.out" }));
      capa.addEventListener("pointermove", e => { if (e.pointerType === "mouse") levar.forEach((f, i) => f((e.clientX / innerWidth - .5) * [70, -110, 150][i])); });
    });
    cada("#exposicao", sala => {
      const parede = $("#parede"), curso = () => parede.scrollWidth - innerWidth;
      const medir = () => { sala.style.height = `${curso() + innerHeight}px`; };
      medir(); ScrollTrigger.addEventListener("refreshInit", medir);
      const andar = gsap.to(parede, { x: () => -curso(), ease: "none", scrollTrigger: { trigger: sala, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
      gsap.fromTo(".andamento", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: sala, start: "top top", end: "bottom bottom", scrub: true } });
      $$(".obra", parede).forEach(o => {
        gsap.fromTo($("img", o), { xPercent: -9 }, { xPercent: 9, ease: "none", scrollTrigger: { trigger: o, containerAnimation: andar, start: "left right", end: "right left", scrub: true } });
        ScrollTrigger.create({ trigger: o, containerAnimation: andar, start: "left 78%", end: "right 12%", toggleClass: "acesa" });
      });
      $$(".palavra", parede).forEach(p => gsap.fromTo(p, { x: 260 }, { x: -260, ease: "none", scrollTrigger: { trigger: p.parentElement, containerAnimation: andar, start: "left right", end: "right left", scrub: true } }));
      // Teclado: leva a parede até a obra em foco
      parede.addEventListener("focusin", e => {
        if (!e.target.matches(":focus-visible")) return;
        const o = e.target.closest(".obra"), y = sala.offsetTop + Math.max(0, Math.min(curso(), o.offsetLeft + o.offsetWidth / 2 - innerWidth / 2));
        lenis ? lenis.scrollTo(y, { duration: .9, force: true }) : scrollTo(0, y);
      });
    });
    const entrarLista = trocou => {
      const linhas = $$("#lista-obras>button");
      if (!linhas.length) return;
      gsap.from(linhas, { y: 46, opacity: 0, duration: .9, ease: "power3.out", stagger: .05, clearProps: "transform,opacity", ...(trocou ? {} : { scrollTrigger: { trigger: "#lista-obras", start: "top 88%" } }) });
      if (trocou) ScrollTrigger.refresh();
    };
    entrarLista(false);
    addEventListener("lista", () => entrarLista(true));

    /* ---------- Avaliações: a nota se afasta e as barras crescem ---------- */
    if ($(".capa-avaliacoes")) {
      gsap.to(".capa-avaliacoes h1", { yPercent: 24, ease: "none", scrollTrigger: { trigger: ".capa-avaliacoes", start: "top top", end: "bottom top", scrub: true } });
      entrada.fromTo(".notas i", { "--v": 0 }, { "--v": 1, duration: 1.6, ease: "power3.out" }, 1.1);
    }

    /* ---------- Foto que cresce até tomar a tela ---------- */
    if ($("#sobre")) gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#sobre", start: "top 40%", end: "bottom bottom", scrub: true } })
      .fromTo(".expande", { clipPath: () => innerWidth > 820 ? "inset(30% 40% 30% 40%)" : "inset(14% 26% 50% 26%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .55 }, .08)
      .fromTo(".expande img", { scale: 1.3 }, { scale: 1, duration: .6 }, .05)
      .fromTo(".expande", { "--sombra": .1 }, { "--sombra": .62, duration: .25 }, .52)
      .fromTo(".cartao", { y: () => innerHeight }, { y: 0, duration: .34, ease: "power2.out" }, .58);

    /* ---------- Números ---------- */
    $$("[data-conta]").forEach(el => {
      const o = { v: 0 }, fim = +el.dataset.conta;
      gsap.to(o, { v: fim, duration: 1.8, ease: "power3.out", onUpdate: () => el.textContent = Math.round(o.v), scrollTrigger: { trigger: el, start: "top 90%" } });
    });

    /* ---------- Rodapé e foto final ---------- */
    gsap.from(".gigante span", { yPercent: 105, duration: 1.4, ease: "power4.out", stagger: .08, scrollTrigger: { trigger: ".gigante", start: "top 92%" } });
    gsap.fromTo("#final img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "footer", start: "bottom bottom", end: "bottom top", scrub: true } });

    /* ---------- Dúvidas abrem com suavidade ---------- */
    $$("#duvidas details").forEach(d => $("summary", d).addEventListener("click", e => {
      e.preventDefault();
      const p = $("div", d), abrindo = !d.open || d.dataset.fecha;
      gsap.killTweensOf(p);
      if (abrindo) {
        delete d.dataset.fecha; d.open = true;
        gsap.fromTo(p, { height: p.dataset.h || 0 }, { height: "auto", duration: .6, ease: "power3.out", onComplete: () => ScrollTrigger.refresh() });
      } else {
        d.dataset.fecha = "1";
        gsap.to(p, { height: 0, duration: .45, ease: "power3.inOut", onComplete: () => { d.open = false; delete d.dataset.fecha; ScrollTrigger.refresh(); } });
      }
    }));

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    addEventListener("load", () => ScrollTrigger.refresh());
  }
}
