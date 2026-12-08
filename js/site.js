/* Barbearia do Felix — interações */
(function () {
  "use strict";
  var D = window.FELIX;
  var doc = document;
  doc.documentElement.classList.add("js");
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function zap(msg) {
    return "https://wa.me/" + D.links.whatsappNumero + "?text=" + encodeURIComponent(msg);
  }
  function nomeUn(id) {
    for (var i = 0; i < D.unidades.length; i++) if (D.unidades[i].id === id) return D.unidades[i].nome;
    return id;
  }
  function ondeUn(id) { return id === "truck" ? "no Barber Truck" : "na unidade " + nomeUn(id); }

  /* ---------- topo, barra inferior e WhatsApp ---------- */
  var topo = $("#topo"), barra = $("#barra"), botaoZap = $(".zap");
  function aoRolar() {
    var y = window.scrollY || 0;
    topo.classList.toggle("is-solido", y > 40);
    var passou = y > window.innerHeight * 0.55;
    barra.classList.toggle("is-visivel", passou);
    botaoZap.classList.toggle("is-visivel", passou);
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  /* ---------- menu (celular) ---------- */
  var menu = $("#menu"), menuBtn = $(".menu-btn");
  function fecharMenu(devolverFoco) {
    if (menu.hidden) return;
    menu.classList.remove("is-aberto");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menu");
    topo.classList.remove("is-menu");
    setTimeout(function () { menu.hidden = true; }, semMovimento ? 0 : 250);
    if (devolverFoco) menuBtn.focus();
  }
  function abrirMenu() {
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Fechar menu");
    requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add("is-aberto"); }); });
  }
  menuBtn.addEventListener("click", function () {
    if (menuBtn.getAttribute("aria-expanded") === "true") fecharMenu(false); else abrirMenu();
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) fecharMenu(false); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharMenu(true); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 960) fecharMenu(false); });

  /* ---------- serviços e planos ---------- */
  function htmlItem(it) {
    var nome = it[0], preco = it[1], min = it[2], desc = it[3], apartir = it[4];
    var d = [];
    if (min) d.push(min + " min");
    if (desc) d.push(esc(desc));
    return '<li><div class="item__l"><span class="item__nome">' + esc(nome) + '</span><span class="item__pontos" aria-hidden="true"></span>' +
      '<span class="item__preco">' + (apartir ? "<small>a partir de</small>" : "") + "R$ " + esc(preco) + "</span></div>" +
      (d.length ? '<p class="item__d">' + d.join(" · ").replace(" · ", ". ") + "</p>" : "") + "</li>";
  }
  function htmlServicos(un) {
    var s = D.servicos[un];
    var h = s.grupos.map(function (g) {
      return '<div class="grupo"><h3>' + esc(g.titulo) + "</h3><ul>" + g.itens.map(htmlItem).join("") + "</ul></div>";
    }).join("");
    if (s.nota) h += '<p class="tabela__nota">' + esc(s.nota) + "</p>";
    return h;
  }
  function htmlPlanos(un) {
    var p = D.planos[un], nome = nomeUn(un), h = "";
    if (p.assinaturas.length) {
      h += '<div><h3>Assinaturas mensais · ' + esc(nome) + '</h3><ul class="assin">' + p.assinaturas.map(function (a) {
        return '<li><span class="assin__nome">' + esc(a[0]) + '</span><span class="assin__preco"><sup>R$</sup>' + esc(a[1]) +
          "<small>" + esc(a[2]) + '</small></span><span class="assin__d">' + esc(a[3]) + "<em>" + esc(a[4]) + "</em></span></li>";
      }).join("") + "</ul></div>";
    }
    if (p.pacotes.length) {
      h += '<div><h3>Pacotes de 4 atendimentos · ' + esc(nome) + '</h3><ul class="pac">' + p.pacotes.map(function (k) {
        return '<li><div class="item__l"><span class="item__nome">' + esc(k[0]) + '</span><span class="item__pontos" aria-hidden="true"></span>' +
          '<span class="item__preco">R$ ' + esc(k[1]) + '</span></div><p class="item__d">' + esc(k[2]) + ". " + esc(k[3]) + "</p></li>";
      }).join("") + "</ul></div>";
    }
    if (p.nota) h += '<p class="planos__nota">' + esc(p.nota) + "</p>";
    var temPlano = p.assinaturas.length || p.pacotes.length;
    h += '<div class="planos__acoes">' +
      '<a class="btn btn--claro btn--g" href="' + D.links.agendar + '" target="_blank" rel="noopener">' +
      (temPlano ? "Assinar pelo Bom Barbeiro" : "Ver pacotes no Bom Barbeiro") + "</a>" +
      '<a class="btn btn--linha btn--g" href="' + zap("Olá! Vim pelo site e quero saber mais sobre os planos do Clube do Felix " + ondeUn(un) + ".") +
      '" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whats"/></svg>Perguntar no WhatsApp</a></div>' +
      (temPlano ? '<p class="obs obs--claro" style="margin-top:-36px">No Bom Barbeiro, escolha ' + (un === "truck" ? "o Barber Truck" : "a unidade " + esc(nome)) +
        " e toque em Assinaturas ou Pacotes.</p>" : "");
    return h;
  }

  var paineis = {
    servicos: { el: $("#painel-servicos"), html: htmlServicos },
    planos: { el: $("#painel-planos"), html: htmlPlanos }
  };
  var botaoServicos = $("#agendar-servicos");

  function mostrar(un, animar) {
    $$("[data-abas]").forEach(function (lista) {
      var grupo = lista.getAttribute("data-abas");
      $$('[role="tab"]', lista).forEach(function (aba) {
        var ativa = aba.getAttribute("data-un") === un;
        aba.setAttribute("aria-selected", ativa ? "true" : "false");
        aba.tabIndex = ativa ? 0 : -1;
        if (ativa) paineis[grupo].el.setAttribute("aria-labelledby", aba.id);
      });
    });
    Object.keys(paineis).forEach(function (k) {
      var p = paineis[k];
      if (animar && !semMovimento) {
        p.el.classList.add("is-trocando");
        setTimeout(function () {
          p.el.innerHTML = p.html(un);
          $$("h3, li", p.el).forEach(function (el, i) { el.style.setProperty("--i", i); });
          p.el.classList.remove("is-trocando");
          p.el.classList.add("is-entrando");
          setTimeout(function () { p.el.classList.remove("is-entrando"); }, 1300);
        }, 200);
      } else {
        p.el.innerHTML = p.html(un);
      }
    });
    botaoServicos.textContent = "Agendar " + ondeUn(un);
    moverInd();
  }
  function moverInd() {
    $$("[data-abas]").forEach(function (lista) {
      var ind = $(".abas__ind", lista);
      if (!ind) { ind = doc.createElement("span"); ind.className = "abas__ind"; ind.setAttribute("aria-hidden", "true"); lista.appendChild(ind); }
      var a = $('[aria-selected="true"]', lista);
      ind.style.width = a.offsetWidth + "px";
      ind.style.transform = "translateX(" + a.offsetLeft + "px)";
    });
  }
  window.addEventListener("resize", moverInd);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(moverInd);

  $$("[data-abas]").forEach(function (lista) {
    var abas = $$('[role="tab"]', lista);
    lista.addEventListener("click", function (e) {
      var aba = e.target.closest('[role="tab"]');
      if (aba && aba.getAttribute("aria-selected") !== "true") mostrar(aba.getAttribute("data-un"), true);
    });
    lista.addEventListener("keydown", function (e) {
      var i = abas.indexOf(doc.activeElement);
      if (i < 0) return;
      var n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % abas.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + abas.length) % abas.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = abas.length - 1;
      if (n < 0) return;
      e.preventDefault();
      mostrar(abas[n].getAttribute("data-un"), true);
      abas[n].focus();
    });
  });
  mostrar("floriano", false);

  /* ---------- galeria ---------- */
  var trilho = $("#trilho");
  var fotos = $$("button[data-i]", trilho);
  var navAnt = $('[data-gal="ant"]'), navProx = $('[data-gal="prox"]');
  function passo() { var li = $("li", trilho); return li ? (li.getBoundingClientRect().width + 16) * 2 : 400; }
  function rolar(dir) { trilho.scrollBy({ left: dir * passo(), behavior: semMovimento ? "auto" : "smooth" }); }
  function estadoNav() {
    navAnt.disabled = trilho.scrollLeft < 8;
    navProx.disabled = trilho.scrollLeft + trilho.clientWidth > trilho.scrollWidth - 8;
  }
  navAnt.addEventListener("click", function () { rolar(-1); });
  navProx.addEventListener("click", function () { rolar(1); });
  trilho.addEventListener("scroll", estadoNav, { passive: true });
  trilho.addEventListener("keydown", function (e) {
    if (e.target !== trilho) return;
    if (e.key === "ArrowRight") { e.preventDefault(); rolar(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); rolar(-1); }
  });
  window.addEventListener("resize", estadoNav);
  estadoNav();

  /* ---------- ampliação ---------- */
  var luz = $("#luz"), luzImg = $("#luz-img"), luzCap = $("#luz-cap"), luzCont = $("#luz-cont");
  var atual = 0, origem = null;
  function pintar(i) {
    var img = $("img", fotos[i]);
    luzImg.src = img.currentSrc || img.src;
    luzImg.alt = img.alt;
    luzCap.textContent = img.alt;
    luzCont.textContent = (i + 1) + " de " + fotos.length;
  }
  function ir(i) {
    atual = (i + fotos.length) % fotos.length;
    if (semMovimento) { pintar(atual); return; }
    luzImg.classList.add("is-saindo");
    setTimeout(function () {
      pintar(atual);
      var pronto = function () { luzImg.classList.remove("is-saindo"); };
      if (luzImg.complete) pronto(); else { luzImg.onload = pronto; luzImg.onerror = pronto; }
    }, 180);
  }
  function abrirLuz(i, botao) {
    origem = botao; atual = i; pintar(i); cursorFora();
    if (typeof luz.showModal === "function") luz.showModal(); else luz.setAttribute("open", "");
    requestAnimationFrame(function () { luz.classList.add("is-aberto"); });
  }
  function fecharLuz() {
    luz.classList.remove("is-aberto");
    setTimeout(function () {
      if (typeof luz.close === "function") luz.close(); else luz.removeAttribute("open");
      if (origem) { origem.scrollIntoView({ block: "nearest", inline: "nearest" }); origem.focus(); }
    }, semMovimento ? 0 : 220);
  }
  fotos.forEach(function (b, i) { b.addEventListener("click", function () { abrirLuz(i, b); }); });
  luz.addEventListener("click", function (e) {
    var alvo = e.target.closest("[data-luz]");
    if (alvo) {
      var a = alvo.getAttribute("data-luz");
      if (a === "fechar") fecharLuz(); else ir(atual + (a === "prox" ? 1 : -1));
    } else if (e.target === luz || e.target.classList.contains("luz__fig")) {
      fecharLuz();
    }
  });
  luz.addEventListener("cancel", function (e) { e.preventDefault(); fecharLuz(); });
  luz.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
  });
  var toqueX = null, toqueY = null;
  luz.addEventListener("touchstart", function (e) { toqueX = e.touches[0].clientX; toqueY = e.touches[0].clientY; }, { passive: true });
  luz.addEventListener("touchend", function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX, dy = e.changedTouches[0].clientY - toqueY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) ir(atual + (dx < 0 ? 1 : -1));
    toqueX = null;
  }, { passive: true });

  /* ---------- entrada das fotos e seção ativa no menu ---------- */
  var revs = $$(".rev");
  if ("IntersectionObserver" in window && !semMovimento) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visto"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    revs.forEach(function (r) { io.observe(r); });
  } else {
    revs.forEach(function (r) { r.classList.add("is-visto"); });
  }
  var links = $$(".nav a");
  if ("IntersectionObserver" in window) {
    var secoes = links.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-aqui", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach(function (s) { io2.observe(s); });
  }

  /* =====================================================================
     Movimento: tudo abaixo é enfeite. Sem ele o site continua completo.
     ===================================================================== */
  var fino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  function aoVer(els, fn, margem) {
    if (!("IntersectionObserver" in window)) { els.forEach(fn); return; }
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { fn(e.target); o.unobserve(e.target); } });
    }, { rootMargin: margem || "0px 0px -10% 0px", threshold: 0.1 });
    els.forEach(function (el) { o.observe(el); });
  }

  /* ---------- pilha de fotos da abertura ---------- */
  var pilha = $("#pilha"), cartas = $$(".carta", pilha), pilhaCont = $("#pilha-cont");
  var ordem = cartas.map(function (_, i) { return i; }), pilhaOcupada = false;
  function pintarPilha() {
    ordem.forEach(function (c, pos) { cartas[c].setAttribute("data-pos", pos); });
    pilhaCont.textContent = (ordem[0] + 1) + " de " + cartas.length;
  }
  function proximaCarta() {
    if (pilhaOcupada) return;
    if (semMovimento) { ordem.push(ordem.shift()); pintarPilha(); return; }
    pilhaOcupada = true;
    var frente = cartas[ordem[0]];
    frente.classList.add("is-saindo");
    setTimeout(function () {
      ordem.push(ordem.shift());
      pintarPilha();
      frente.classList.remove("is-saindo");
      setTimeout(function () { pilhaOcupada = false; }, 380);
    }, 340);
  }
  $(".pilha__btn", pilha).addEventListener("click", proximaCarta);
  var pilhaX = null;
  pilha.addEventListener("touchstart", function (e) { pilhaX = e.touches[0].clientX; }, { passive: true });
  pilha.addEventListener("touchend", function (e) {
    if (pilhaX !== null && Math.abs(e.changedTouches[0].clientX - pilhaX) > 40) proximaCarta();
    pilhaX = null;
  }, { passive: true });
  setTimeout(function () { pilha.classList.add("is-pronta"); }, semMovimento ? 0 : 260);
  if (fino && !semMovimento) {
    var hero = $(".hero");
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      pilha.style.setProperty("--px", ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
      pilha.style.setProperty("--py", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    });
    hero.addEventListener("pointerleave", function () { pilha.style.setProperty("--px", 0); pilha.style.setProperty("--py", 0); });
  }

  /* ---------- títulos: palavras que sobem ---------- */
  function dividir(el, passo) {
    var i = 0;
    Array.prototype.slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType !== 3 || !n.textContent.trim()) return;
      var frag = doc.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (t) {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.appendChild(doc.createTextNode(" ")); return; }
        var fora = doc.createElement("span"), dentro = doc.createElement("span");
        fora.className = "pal"; dentro.textContent = t; dentro.style.setProperty("--i", (i++) * (passo || 1));
        fora.appendChild(dentro); frag.appendChild(fora);
      });
      el.replaceChild(frag, n);
    });
    el.classList.add("is-dividido");
  }
  if (!semMovimento) {
    var titulos = $$(".tit, .final__tit, .un__nome");
    titulos.forEach(function (t) { dividir(t); });
    aoVer(titulos, function (t) { t.classList.add("is-visto"); });
    var fatos = $$(".regua__lista dt");
    fatos.forEach(function (t, i) { dividir(t); $(".pal > span", t).style.setProperty("--i", i * 2.4); });
    aoVer([$(".regua__lista")], function () { fatos.forEach(function (t) { t.classList.add("is-visto"); }); });
  }

  /* ---------- nota: contagem ---------- */
  var notaNum = $(".nota__num");
  if (!semMovimento) {
    notaNum.textContent = "0,0";
    aoVer([notaNum], function () {
      var t0 = null, dur = 1500;
      (function anda(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        notaNum.textContent = (5 * e).toFixed(1).replace(".", ",");
        if (k < 1) requestAnimationFrame(anda);
      })(performance.now());
    }, "0px 0px -20% 0px");
  }

  /* ---------- galeria: entrada, arrastar com o mouse, profundidade, cursor ---------- */
  $$("li", trilho).forEach(function (li, i) { li.style.setProperty("--i", Math.min(i, 6)); });
  aoVer([trilho], function () {
    trilho.classList.add("is-visto");
    setTimeout(function () { $$("li", trilho).forEach(function (li) { li.style.setProperty("--i", 0); }); }, 1500);
  });
  var galImgs = $$("img", trilho), galSujo = true;
  function profundidade() {
    galSujo = false;
    var meio = window.innerWidth / 2;
    galImgs.forEach(function (img) {
      var r = img.parentNode.getBoundingClientRect();
      if (r.right < -100 || r.left > window.innerWidth + 100) return;
      var d = (r.left + r.width / 2 - meio) / window.innerWidth;
      img.style.transform = "translate3d(" + (-d * 30).toFixed(1) + "px,0,0) scale(1.14)";
    });
  }
  trilho.addEventListener("scroll", function () { galSujo = true; }, { passive: true });
  window.addEventListener("resize", function () { galSujo = true; });

  var arr = null, arrastou = false, galVel = 0;
  trilho.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    arr = { x: e.clientX, s: trilho.scrollLeft, ux: e.clientX }; arrastou = false; galVel = 0;
    if (cursor) cursor.classList.add("is-apertado");
  });
  window.addEventListener("pointermove", function (e) {
    if (!arr) return;
    var dx = e.clientX - arr.x;
    if (!arrastou && Math.abs(dx) > 6) { arrastou = true; trilho.classList.add("is-arrastando"); }
    if (arrastou) { trilho.scrollLeft = arr.s - dx; galVel = e.clientX - arr.ux; arr.ux = e.clientX; }
  });
  window.addEventListener("pointerup", function () {
    if (!arr) return;
    arr = null;
    if (cursor) cursor.classList.remove("is-apertado");
    if (arrastou) { trilho.classList.remove("is-arrastando"); setTimeout(function () { arrastou = false; }, 0); }
  });
  trilho.addEventListener("click", function (e) { if (arrastou) { e.preventDefault(); e.stopPropagation(); } }, true);
  trilho.addEventListener("dragstart", function (e) { e.preventDefault(); });

  var cursor = null, cx = 0, cy = 0, tx = 0, ty = 0;
  function cursorFora() { if (cursor) cursor.classList.remove("is-on"); }
  if (fino && !semMovimento) {
    cursor = doc.createElement("div");
    cursor.className = "cursor"; cursor.setAttribute("aria-hidden", "true"); cursor.textContent = "ampliar";
    doc.body.appendChild(cursor);
    doc.documentElement.classList.add("tem-cursor");
    trilho.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse") return;
      cx = tx = e.clientX; cy = ty = e.clientY; cursor.classList.add("is-on");
    });
    trilho.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (e.pointerType === "mouse" && !luz.open) cursor.classList.add("is-on");
    });
    trilho.addEventListener("pointerleave", cursorFora);
  }

  /* ---------- botões magnéticos (só com mouse) ---------- */
  if (fino && !semMovimento) {
    var ima = null;
    doc.addEventListener("pointermove", function (e) {
      var b = e.target.closest ? e.target.closest(".btn--g, .zap, .topo__cta") : null;
      if (b !== ima) { if (ima) ima.style.transform = ""; ima = b; }
      if (!b) return;
      var r = b.getBoundingClientRect();
      b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + "px)";
    }, { passive: true });
  }

  /* ---------- laço único: progresso, régua, linha do tempo, faixa ---------- */
  var prog = $("#prog"), heroFundo = $(".hero__fundo"), marcas = $(".regua__marcas");
  var linha = $(".linha"), passos = $$("li", linha);
  var faixa = $("#faixa"), faixaL = 0, faixaX = 0, faixaVisivel = false;
  if (!semMovimento) {
    var grupo = $(".faixa__grupo", faixa);
    faixa.appendChild(grupo.cloneNode(true)); faixa.appendChild(grupo.cloneNode(true));
    var medir = function () { faixaL = grupo.getBoundingClientRect().width; };
    medir(); window.addEventListener("resize", medir);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(medir);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { faixaVisivel = es[0].isIntersecting; }).observe(faixa.parentNode);
    } else faixaVisivel = true;
  }
  if (semMovimento) passos.forEach(function (li) { li.classList.add("is-on"); });

  var yAntes = -1, vel = 0;
  function quadro() {
    var y = window.scrollY || 0, vh = window.innerHeight;
    if (y !== yAntes) {
      var max = doc.documentElement.scrollHeight - vh;
      prog.style.clipPath = "inset(0 " + (100 - (max > 0 ? Math.min(1, y / max) * 100 : 0)).toFixed(2) + "% 0 0)";
      if (!semMovimento) {
        if (y < vh * 1.3) heroFundo.style.setProperty("--hx", (-y * 0.32).toFixed(1) + "px");
        marcas.style.setProperty("--rx", (-y * 0.14).toFixed(1) + "px");
        var r = linha.getBoundingClientRect();
        if (r.bottom > -300 && r.top < vh + 300) {
          linha.style.setProperty("--p", Math.max(0, Math.min(1, (vh * 0.7 - r.top) / r.height)).toFixed(4));
          passos.forEach(function (li) { li.classList.toggle("is-on", li.getBoundingClientRect().top < vh * 0.74); });
        }
        galSujo = true;
      }
    }
    if (!semMovimento) {
      vel += ((yAntes < 0 ? 0 : y - yAntes) - vel) * 0.1;
      if (faixaVisivel && faixaL) {
        faixaX -= 0.7 + vel * 0.3;
        faixaX = ((faixaX % faixaL) - faixaL) % faixaL;
        faixa.style.transform = "translate3d(" + faixaX.toFixed(1) + "px,0,0)";
      }
      if (!arr && Math.abs(galVel) > 0.4) { trilho.scrollLeft -= galVel; galVel *= 0.93; }
      if (galSujo) profundidade();
      if (cursor) {
        cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
        cursor.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      }
    }
    yAntes = y;
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
})();
