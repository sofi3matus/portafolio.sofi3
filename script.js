/* =========================================================
   sof.me — interacciones
   1. Cursor espada (sólo con mouse; en celular no)
   2. Arte braille que se transforma al pasar el mouse / tocar
   3. Franjas animadas al pie de cada página
   4. Placeholders para imágenes/videos que falten
   ========================================================= */

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 0. SIN VIUDAS NI HUÉRFANAS ---------- */
  // La última palabra de cada párrafo va unida a la anterior con un espacio que no se corta,
  // así nunca queda una palabra sola en la última línea (en ninguna pantalla).
  document.querySelectorAll("p, figcaption").forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null, n;
    while ((n = walker.nextNode())) if (n.data.trim()) last = n;
    if (!last) return;
    const t = last.data.replace(/\s+$/, "");
    const i = t.lastIndexOf(" ");
    if (i > 0 && t.length - i < 22) last.data = t.slice(0, i) + "\u00A0" + t.slice(i + 1);
  });

  /* ---------- 1. CURSOR ESPADA ---------- */
  // Mi espada de plata como cursor: chica y quieta, apunta como flecha.
  // Sólo se inclina un poco al moverse, brilla en los links y da un golpecito al hacer clic.
  const sword = document.querySelector(".sword");

  if (sword && finePointer) {
    document.documentElement.classList.add("has-sword");

    // hoja = imagen + brillo
    const img = sword.querySelector("img");
    const blade = document.createElement("div");
    blade.className = "sword__blade";
    const shine = img.cloneNode();
    shine.className = "sword__shine";
    shine.setAttribute("aria-hidden", "true");
    img.replaceWith(blade);
    blade.append(img, shine);

    const BASE = 135;                  // punta arriba-izquierda, empuñadura abajo-derecha
    let mx = -100, my = -100;          // mouse
    let x = mx, y = my;                // espada (va un poquito detrás: tiene peso)
    let tilt = 0, tiltVel = 0, swing = 0, scale = 1;
    let hovering = false;

    window.addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      sword.style.opacity = "";
    });
    document.addEventListener("pointerleave", () => { sword.style.opacity = "0"; });
    document.addEventListener("pointerover", (e) => {
      hovering = !!e.target.closest("a, button, .braille");
      sword.classList.toggle("is-hover", hovering);
    });
    window.addEventListener("pointerdown", (e) => {
      swing = -22;                                   // un golpecito seco, nada más
    });

    let lastX = x;
    const tick = () => {
      // la espada sigue al mouse con un leve arrastre (la punta llega casi exacta)
      x += (mx - x) * 0.55;
      y += (my - y) * 0.55;
      const dx = x - lastX; lastX = x;
      // se inclina hacia donde vas, como un péndulo con resorte
      const target = Math.max(-18, Math.min(18, dx * 1.2)) + (hovering ? -10 : 0);
      tiltVel += (target - tilt) * 0.1;
      tiltVel *= 0.8;
      tilt += tiltVel;
      swing *= 0.84;
      scale += ((hovering ? 1.08 : 1) - scale) * 0.2;
      sword.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      blade.style.transform = `rotate(${BASE + tilt + swing}deg) scale(${scale})`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // estrellitas tipo ascii (como la ⭒ de "sof.me ⭒ concepto visual")
  const GLYPHS = ["⭒", "⭒", "⭒", "⭑", "✧", "⋆", "˚", "⊹"];
  function sparkle(px, py, count) {
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      const ang = Math.random() * Math.PI * 2;
      const dist = 20 + Math.random() * (count > 1 ? 50 : 18);
      s.style.left = px + "px";
      s.style.top = py + "px";
      s.style.fontSize = 12 + Math.random() * 12 + "px";
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      s.style.setProperty("--rot", (Math.random() * 360 - 180) + "deg");
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  }

  /* ---------- 2. ARTE BRAILLE ---------- */
  // Dibujo inicial (A) y en lo que se convierte (B)
  const ART_A = [
    "⠀⠀⢸⡿⢦⣄⠀⢀⣠⣴⣶⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠘⣷⠀⠉⠛⠛⠉⢰⡇⠀⠀⠘⣷⣦⣾⡇⠀⠀⠀⠀⠀⠀⠀",
    "⠀⢀⣰⠿⠀⠀⠀⠀⠀⢿⡁⠀⢀⣴⣿⣿⣿⣶⡄⠀⠀⠀⠀⠀⠀",
    "⣴⣿⣁⡀⠀⠀⠀⠀⠀⠀⠻⣦⡀⠀⠀⢿⠃⠀⢀⣤⡀⠀⠀⠀⠀",
    "⠀⠈⠉⠛⣿⡀⠀⣰⠟⠛⠛⠛⠛⠀⠀⠀⠀⣠⡾⢻⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠈⣷⣼⠏⠀⠀⠀⢻⣟⠻⠿⢶⡾⠋⠀⢸⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠘⠃⠀⣴⠀⠀⠈⢻⣆⠀⠀⠀⠀⠀⠀⠻⢶⣤⣀⠀",
    "⠀⠀⠀⠀⠀⠘⢷⣾⣿⣤⣄⠀⢈⣿⠀⠀⠀⠀⠀⠀⠀⢀⣉⣿⠿",
    "⠀⠀⠀⠀⠀⢀⣾⠿⣿⡏⠉⢠⣾⠃⠀⠀⠀⠀⠀⢀⣾⠛⠋⠁⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠙⠃⠀⣿⡷⠿⠟⠛⢿⣦⡀⢸⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢿⣿⠃⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠀⠀⠀",
  ];
  const ART_B = [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⢀⡤⠒⠢⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣶⣀⡤⠀⠀⠀⠀",
    "⠀⢀⠏⠀⠀⠀⢀⡇⠀⠀⠀⠀⠠⠀⠀⠀⠀⠉⠙⡇⠀⠀⠀⠀⠀",
    "⠀⠸⡀⠀⠀⠒⠁⠀⠀⠀⠀⣠⢯⠄⠀⠀⠀⠀⠀⠀⠨⠀⠀⠀⠀",
    "⠀⠀⢣⡀⠀⠀⠀⠀⠀⠄⡜⢽⣿⣾⡵⠤⠆⠐⢀⠀⠈⡆⠀⠀⠀",
    "⠀⠀⠀⠀⠑⠒⠒⠒⠀⠀⠀⠀⢯⠆⠀⠀⠀⠀⠀⠀⠀⡃⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠀⠀⠀⢀⠀⢂⠀⡜⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣢⠶⣟⠓⠦⠂⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⣀⡴⠒⠘⠉⠉⠁⠀⠀⠀⠀⠇⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⡎⠀⢠⠖⠤⢄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠸⡄⠀⠈⠣⠂⠀⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠈⠒⠢⠤⠤⠞⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  ];
  const toGrid = (rows) => rows.map((r) => [...r]);
  const GRID_A = toGrid(ART_A), GRID_B = toGrid(ART_B);
  const NOISE = "⠁⠂⠄⠈⠐⠠⡀⢀⠃⠅⠘⠰⡄⢠⠿⣿⣤⠶";

  document.querySelectorAll(".braille").forEach((el) => {
    let current = GRID_A.map((r) => r.slice());
    let showingB = false;
    let raf = 0;
    const render = () => { el.textContent = current.map((r) => r.join("")).join("\n"); };
    render();

    // transformación "chispeante": cada caracter cambia en un momento aleatorio
    const morphTo = (target) => {
      cancelAnimationFrame(raf);
      if (reduceMotion) { current = target.map((r) => r.slice()); render(); return; }
      const start = performance.now();
      const DUR = 650;
      const delays = target.map((r) => r.map(() => Math.random() * DUR * 0.7));
      const step = (now) => {
        const t = now - start;
        let done = true;
        target.forEach((row, i) => row.forEach((ch, j) => {
          if (t >= delays[i][j] + 120) current[i][j] = ch;
          else if (t >= delays[i][j]) { current[i][j] = NOISE[(Math.random() * NOISE.length) | 0]; done = false; }
          else done = false;
        }));
        render();
        if (!done) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const show = (b) => { if (b === showingB) return; showingB = b; morphTo(b ? GRID_B : GRID_A); };
    if (finePointer) {
      el.addEventListener("pointerenter", () => show(true));
      el.addEventListener("pointerleave", () => show(false));
    } else {
      el.addEventListener("click", () => show(!showingB));   // en celular: tocar
    }
  });

  /* ---------- 2b. BOTÓN VOLVER (estrella braille) ---------- */
  // Al pasar el mouse la estrella se deshace en puntitos sueltos y se vuelve a armar.
  const LOOSE = "⠁⠂⠄⠈⠐⠠⡀⢀⠃⠘⠆⠰";
  document.querySelectorAll(".back-star").forEach((btn) => {
    const art = btn.querySelector(".back-star__art");
    const grid = art.textContent.split("\n").map((r) => [...r]);
    let raf = 0;
    const render = (g) => { art.textContent = g.map((r) => r.join("")).join("\n"); };

    const dissolve = (leaving = false) => {
      if (reduceMotion) return;
      cancelAnimationFrame(raf);
      const start = performance.now();
      const DUR = leaving ? 320 : 700;
      // cada caracter con tinta se desarma y se rearma en su propio momento
      const timing = grid.map((r) => r.map((ch) => ch === "⠀" ? null :
        { off: Math.random() * DUR * 0.35, back: DUR * 0.45 + Math.random() * DUR * 0.5 }));
      const step = (now) => {
        const t = now - start;
        let done = true;
        const frame = grid.map((r, i) => r.map((ch, j) => {
          const tm = timing[i][j];
          if (!tm) return ch;
          if (t < tm.off) { done = false; return ch; }
          if (leaving || t < tm.back) {
            done = leaving ? t >= DUR && done : false;
            return Math.random() < (leaving ? 0.35 : 0.5) ? "⠀" : LOOSE[(Math.random() * LOOSE.length) | 0];
          }
          return ch;
        }));
        render(frame);
        if (!done && t < DUR + 200) raf = requestAnimationFrame(step);
        else if (!leaving) render(grid);
      };
      raf = requestAnimationFrame(step);
    };
    btn.addEventListener("pointerenter", () => dissolve());
    btn.addEventListener("focus", () => dissolve());

    // click: la estrella se deshace del todo, suelta estrellitas y vuelve atrás
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const r = art.getBoundingClientRect();
      if (!reduceMotion) sparkle(r.left + r.width / 2, r.top + r.height / 2, 8);
      btn.classList.add("is-leaving");
      dissolve(true);
      setTimeout(() => {
        const go = () => {
          location.href = btn.getAttribute("href");   // siempre directo al inicio, no a la página anterior
        };
        if (window.__sofmeLeave) window.__sofmeLeave(go); else go();
      }, reduceMotion ? 0 : 200);
    });
    // al volver con el botón "atrás" del navegador, la estrella aparece entera
    window.addEventListener("pageshow", () => { btn.classList.remove("is-leaving"); render(grid); });
  });

  /* ---------- 4. PLACEHOLDERS ---------- */
  document.querySelectorAll("figure img, figure video").forEach((media) => {
    const fig = media.closest("figure");
    const mark = () => fig.classList.add("is-missing");
    if (media.tagName === "IMG") {
      if (media.complete && media.naturalWidth === 0) mark();
      else media.addEventListener("error", mark);
    } else {
      // con <source>: si fallan todas, el error llega en la última
      const sources = media.querySelectorAll("source");
      const last = sources[sources.length - 1];
      (last || media).addEventListener("error", mark);
      media.addEventListener("loadeddata", () => fig.classList.remove("is-missing"));
    }
  });

  // vistas previas de la portada: si todavía no exportas la imagen del UI kit,
  // usa una imagen parecida del proyecto
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const useFallback = () => { if (img.src.indexOf(img.dataset.fallback) === -1) img.src = img.dataset.fallback; };
    if (img.complete && img.naturalWidth === 0) useFallback();
    else img.addEventListener("error", useFallback, { once: true });
  });

  /* ---------- 4b. VISTA PREVIA FIJA AL CENTRO (portada) ---------- */
  const vista = document.querySelector(".hero__view");
  if (vista && finePointer) {
    const vImg = vista.querySelector("img"), vCap = vista.querySelector(".hero__cap");
    document.querySelectorAll(".hero__list a[data-preview]").forEach((a) => {
      new Image().src = a.dataset.preview;                      // precarga, así aparece al tiro
      a.addEventListener("pointerenter", () => {
        vImg.src = a.dataset.preview;
        vCap.textContent = `⭒ ${a.querySelector(".hero__name").textContent} ⭒`;
        vista.classList.add("is-on");
      });
      a.addEventListener("pointerleave", () => vista.classList.remove("is-on"));
    });
  }

  /* ---------- 4c. PILA 3D DE LA PLAYLIST (propuesta) ---------- */
  // cada carta tiene su lugar en la pila (--p); cada tanto la de adelante se va al fondo
  const pila = document.querySelector(".pila");
  if (pila) {
    const cartas = [...pila.querySelectorAll(".pila__carta")];
    let orden = cartas.slice();
    const ubicar = () => orden.forEach((c, i) => c.style.setProperty("--p", i));
    ubicar();
    if (!reduceMotion) {
      let pausa = false;
      pila.addEventListener("pointerenter", () => (pausa = true));
      pila.addEventListener("pointerleave", () => (pausa = false));
      setInterval(() => {
        if (pausa || document.hidden) return;
        const primera = orden[0];
        primera.classList.add("is-saliendo");
        setTimeout(() => {
          // la que salió reaparece al fondo sin cruzar por delante de las demás
          primera.style.transition = "none";
          primera.classList.remove("is-saliendo");
          orden = orden.slice(1).concat(primera);
          ubicar();
          void primera.offsetWidth;
          primera.style.transition = "";
        }, 520);
      }, 2200);
    }
  }

  /* ---------- 4d. CRISIS EXISTENCIAL: capas que se despegan + ¿lo ves? para arrancar ---------- */
  const pilaCx = document.querySelector(".cx-pila");
  if (pilaCx) {
    const capas = [...pilaCx.querySelectorAll(".cx-capa")];
    const items = [...document.querySelectorAll(".cx-lista li")];
    const pegar = document.querySelector(".cx-pegar");
    const pista = document.querySelector(".cx-pista__txt");
    let arriba = 0;                                   // índice de la capa que se ve
    const pintar = () => {
      capas.forEach((c, i) => {
        c.classList.toggle("is-despegada", i < arriba);
        c.classList.toggle("is-arriba", i === arriba);
      });
      items.forEach((li, i) => li.classList.toggle("is-activa", i === arriba));
      const ultima = arriba === capas.length - 1;
      pegar.hidden = arriba === 0;
      pista.textContent = ultima ? "llegaste al fondo" : "toca la capa para despegarla";
    };
    const despegar = () => {
      if (arriba < capas.length - 1) { arriba++; pintar(); }
      else { arriba = 0; pintar(); }                 // al fondo: se vuelve a pegar todo
    };
    pilaCx.addEventListener("click", despegar);
    pilaCx.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); despegar(); } });
    items.forEach((li, i) => li.addEventListener("click", () => { arriba = i; pintar(); }));
    pegar.addEventListener("click", () => { arriba = 0; pintar(); });
    pintar();
  }

  const tirasCx = document.querySelector(".cx-tiras");
  if (tirasCx) {
    const seccion = document.querySelector(".crisis");
    const cuenta = document.querySelector(".cx-loves__cuenta");
    const TOTAL = 10;
    for (let i = 0; i < TOTAL; i++) {
      const t = document.createElement("span");
      t.className = "cx-tira";
      t.textContent = "¿lo ves?";
      tirasCx.appendChild(t);
    }
    const contar = () => {
      const quedan = tirasCx.querySelectorAll(".cx-tira:not(.is-arrancada)").length;
      cuenta.textContent = quedan === TOTAL ? "" : quedan ? `quedan ${quedan}` : "ya no quedan";
    };
    // arrastrar: una tira se arranca y queda suelta en la página (como una estampilla)
    const arrastrar = (el, e, dx, dy) => {
      el.classList.add("is-agarrada");
      el.setPointerCapture(e.pointerId);
      const base = seccion.getBoundingClientRect();
      const mover = (ev) => {
        el.style.left = ev.clientX - base.left - dx + "px";
        el.style.top = ev.clientY - base.top - dy + "px";
      };
      const soltar = () => {
        el.classList.remove("is-agarrada");
        el.style.setProperty("--rot", (Math.random() * 16 - 8).toFixed(1) + "deg");
        el.removeEventListener("pointermove", mover);
        el.removeEventListener("pointerup", soltar);
        el.removeEventListener("pointercancel", soltar);
      };
      el.addEventListener("pointermove", mover);
      el.addEventListener("pointerup", soltar);
      el.addEventListener("pointercancel", soltar);
      mover(e);
    };
    tirasCx.addEventListener("pointerdown", (e) => {
      const tira = e.target.closest(".cx-tira");
      if (!tira || tira.classList.contains("is-arrancada")) return;
      e.preventDefault();
      const r = tira.getBoundingClientRect();
      const est = document.createElement("span");
      est.className = "cx-estampa";
      est.textContent = "¿lo ves?";
      seccion.appendChild(est);
      tira.classList.add("is-arrancada");
      contar();
      arrastrar(est, e, Math.min(e.clientX - r.left, est.offsetWidth / 2), e.clientY - r.top);
      if (!reduceMotion) sparkle(e.clientX, e.clientY, 4);
    });
    seccion.addEventListener("pointerdown", (e) => {
      const est = e.target.closest(".cx-estampa");
      if (!est) return;
      e.preventDefault();
      const r = est.getBoundingClientRect();
      seccion.appendChild(est);                       // la que tomas queda encima
      arrastrar(est, e, e.clientX - r.left, e.clientY - r.top);
    });
  }

  /* ---------- 4e. COSAS QUE ME INSPIRAN: cajas de selección, lista y arrastrar ---------- */
  const mesa = document.querySelector(".insp__mesa");
  if (mesa) {
    const objs = [...mesa.querySelectorAll(".insp-obj")];
    const items = [...document.querySelectorAll(".insp__lista li")];
    // los 8 cuadraditos de cada caja (esquinas y mitades)
    const PUNTOS = [[0,0],[50,0],[100,0],[100,50],[100,100],[50,100],[0,100],[0,50]];
    objs.forEach((o) => PUNTOS.forEach(([x, y]) => {
      const h = document.createElement("span");
      h.className = "insp-obj__h";
      h.style.left = x + "%"; h.style.top = y + "%";
      o.appendChild(h);
    }));
    const activar = (n) => {
      objs.forEach((o) => o.classList.toggle("is-activo", o.dataset.n === n));
      items.forEach((li) => li.classList.toggle("is-activo", li.dataset.n === n));
    };
    [...objs, ...items].forEach((el) => {
      el.addEventListener("pointerenter", () => activar(el.dataset.n));
      el.addEventListener("pointerleave", () => activar(null));
    });
    // arrastrar (solo en pantallas grandes: en celular quedan en grilla)
    const sePuede = () => window.matchMedia("(min-width: 641px)").matches;
    let z = 10;
    objs.forEach((o) => o.addEventListener("pointerdown", (e) => {
      if (!sePuede()) return;
      e.preventDefault();
      const m = mesa.getBoundingClientRect(), r = o.getBoundingClientRect();
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      o.style.zIndex = ++z;
      o.classList.add("is-agarrado");
      o.setPointerCapture(e.pointerId);
      const mover = (ev) => {
        const x = Math.max(-20, Math.min(m.width - r.width + 20, ev.clientX - m.left - dx));
        const y = Math.max(-20, Math.min(m.height - r.height + 20, ev.clientY - m.top - dy));
        o.style.left = x + "px"; o.style.top = y + "px";
      };
      const soltar = () => {
        o.classList.remove("is-agarrado");
        o.removeEventListener("pointermove", mover);
        o.removeEventListener("pointerup", soltar);
        o.removeEventListener("pointercancel", soltar);
      };
      o.addEventListener("pointermove", mover);
      o.addEventListener("pointerup", soltar);
      o.addEventListener("pointercancel", soltar);
    }));
  }

  /* ---------- 4f. ¿HABLEMOS?: ventanita en el home ---------- */
  // No sale al entrar: sale cada vez que la persona vuelve al inicio desde un proyecto.
  // Deja de salir solo cuando ya apretó "sí" (ya te escribió).
  const KEY_P = "sofme-vio-proyecto";
  if (document.querySelector(".pie__nav")) {   // estoy en una página de proyecto
    try { sessionStorage.setItem(KEY_P, "1"); } catch (e) {}
  }
  const ventanaH = document.querySelector(".hablemos");
  if (ventanaH) {
    const KEY_H = "sofme-hablemos";
    let vista = false, vioProyecto = false;
    try {
      vista = sessionStorage.getItem(KEY_H) === "1";
      vioProyecto = sessionStorage.getItem(KEY_P) === "1";
      sessionStorage.removeItem(KEY_P);         // se usa una vez: la próxima vuelta desde un proyecto la vuelve a encender
    } catch (e) {}
    const marcar = () => { try { sessionStorage.setItem(KEY_H, "1"); } catch (e) {} };
    const cerrar = () => {
      if (reduceMotion) { ventanaH.hidden = true; return; }
      ventanaH.classList.add("is-cerrando");
      setTimeout(() => { ventanaH.hidden = true; ventanaH.classList.remove("is-cerrando"); }, 650);
    };
    // tachas: una fila por todo el borde, como en marroquinería; se clavan una tras otra
    const clavar = () => {
      const cont = ventanaH.querySelector(".tachas");
      if (!cont) return;
      const v = ventanaH.querySelector(".hablemos__ventana");
      const W = v.offsetWidth, H = v.offsetHeight, PASO = 46;   // separadas, como remaches (no como bordado de mostacillas)
      const pts = [];
      const lado = (x0, y0, x1, y1) => {
        const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / PASO));
        for (let i = 0; i < n; i++) pts.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]);
      };
      lado(0, 0, W, 0); lado(W, 0, W, H); lado(W, H, 0, H); lado(0, H, 0, 0);
      cont.innerHTML = "";
      pts.forEach(([x, y], i) => {
        const img = document.createElement("img");
        img.src = "img/tacha.png"; img.alt = "";
        img.style.left = x + "px"; img.style.top = y + "px";
        img.style.animationDelay = (1.45 + i * 0.11) + "s";
        cont.appendChild(img);
      });
    };
    if (!vista && vioProyecto) setTimeout(() => { ventanaH.hidden = false; clavar(); }, 900);
    // si se vuelve con el gesto de "atrás" del celular, el navegador muestra el inicio guardado: revisar de nuevo
    window.addEventListener("pageshow", (e) => {
      if (!e.persisted) return;
      let ya = false, vio = false;
      try { ya = sessionStorage.getItem(KEY_H) === "1"; vio = sessionStorage.getItem(KEY_P) === "1"; sessionStorage.removeItem(KEY_P); } catch (err) {}
      if (!ya && vio && ventanaH.hidden) setTimeout(() => { ventanaH.hidden = false; clavar(); }, 600);
    });
    ventanaH.querySelector(".hablemos__x").addEventListener("click", cerrar);
    ventanaH.querySelectorAll('a[href^="mailto"]').forEach((a) => a.addEventListener("click", marcar));
    // "sí": primero se rompe el sello de lacre y después se abre el correo
    const btnSi = ventanaH.querySelector(".hablemos__btn"), sello = ventanaH.querySelector(".sello");
    if (btnSi && sello && !reduceMotion) {
      btnSi.addEventListener("click", (e) => {
        e.preventDefault();
        sello.classList.add("is-roto");
        // las tachas se desclavan del borde y se juntan formando una estrella
        const capa = ventanaH.querySelector(".tachas");
        const tachas = [...ventanaH.querySelectorAll(".tachas img")];
        const v = ventanaH.querySelector(".hablemos__ventana");
        if (capa && tachas.length) {
          const cx = v.offsetWidth / 2, cy = v.offsetHeight / 2;
          const R = Math.max(70, v.offsetHeight * 0.95), r = R * 0.45;
          // 30 puntos: cada punta, cada esquina interior y dos entre medio
          const vert = [];
          for (let k = 0; k < 10; k++) {
            const ang = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r : R;
            vert.push([cx + rr * Math.cos(ang), cy + rr * Math.sin(ang)]);
          }
          const pts = [];
          vert.forEach((p, k) => { const q = vert[(k + 1) % 10]; for (let j = 0; j < 3; j++) pts.push([p[0] + (q[0] - p[0]) * j / 3, p[1] + (q[1] - p[1]) * j / 3]); });
          // si faltan tachas, salen más desde el botón "sí"
          const sr = sello.getBoundingClientRect(), vr = v.getBoundingClientRect();
          while (tachas.length < pts.length) {
            const img = document.createElement("img");
            img.src = "img/tacha.png"; img.alt = "";
            img.style.animation = "none";
            img.style.left = sr.left - vr.left + sr.width / 2 + "px";
            img.style.top = sr.top - vr.top + sr.height / 2 + "px";
            capa.appendChild(img); tachas.push(img);
          }
          void capa.offsetWidth;   // que el navegador registre el punto de partida antes de moverlas
          tachas.slice(0, pts.length).forEach((img, i) => {
            img.style.animation = "none";
            img.style.transition = `left .7s cubic-bezier(.5, -0.3, .3, 1.3) ${i * 0.02}s, top .7s cubic-bezier(.5, -0.3, .3, 1.3) ${i * 0.02}s`;
            img.style.left = pts[i][0] + "px";
            img.style.top = pts[i][1] + "px";
          });
          ventanaH.classList.add("is-estrella");
        }
        setTimeout(() => { window.location.href = btnSi.href; }, tachas.length ? 1900 : 450);
      });
    }
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !ventanaH.hidden) cerrar(); });
    // se puede mover tomándola de la barra
    const barra = ventanaH.querySelector(".hablemos__barra");
    barra.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      const r = ventanaH.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      barra.setPointerCapture(e.pointerId);
      const mover = (ev) => {
        ventanaH.style.left = Math.max(0, Math.min(innerWidth - r.width, ev.clientX - dx)) + "px";
        ventanaH.style.top = Math.max(60, Math.min(innerHeight - r.height, ev.clientY - dy)) + "px";
        ventanaH.style.bottom = "auto"; ventanaH.style.translate = "none";
      };
      const soltar = () => { barra.removeEventListener("pointermove", mover); barra.removeEventListener("pointerup", soltar); };
      barra.addEventListener("pointermove", mover);
      barra.addEventListener("pointerup", soltar);
    });
  }

  /* ---------- 4g. MENÚ: la palabra se deshace en braille y se rearma en otra ----------
     contacto → "hola ⭒"   ·   sobre mí → "yo ⭒" */
  const PUNTOS = "⠁⠂⠄⠈⠐⠠⡀⢀⠃⠘⠆⠰⠉⠒⠤⣀⠿⣿";
  const brailleCambia = (el, B) => {
    if (!el || !finePointer) return;
    const A = el.textContent;
    el.style.display = "inline-block"; el.style.whiteSpace = "nowrap";
    el.style.minWidth = el.getBoundingClientRect().width + "px";   // que el menú no salte
    let raf = 0;
    const armar = (destino) => {
      cancelAnimationFrame(raf);
      if (reduceMotion) { el.textContent = destino; return; }
      const n = Math.max(A.length, destino.length), t0 = performance.now(), DUR = 420;
      const cuando = Array.from({ length: n }, (_, i) => (i / n) * DUR * 0.6 + Math.random() * 90);
      const paso = (now) => {
        const t = now - t0;
        let out = "", listo = true;
        for (let i = 0; i < n; i++) {
          if (t >= cuando[i] + 110) out += destino[i] || "";
          else { out += PUNTOS[(Math.random() * PUNTOS.length) | 0]; listo = false; }
        }
        el.textContent = out;
        if (!listo) raf = requestAnimationFrame(paso);
      };
      raf = requestAnimationFrame(paso);
    };
    el.addEventListener("pointerenter", () => armar(B));
    el.addEventListener("pointerleave", () => armar(A));
  };
  brailleCambia(document.querySelector(".topbar__nav .contacto"), "hola ⭒");
  brailleCambia(document.querySelector('.topbar__nav a[href="sobre-mi.html"]'), "yo ⭒");

  /* ---------- 4i. VENTANAS: clic en una imagen = se abre grande en una ventanita ---------- */
  let abiertas = 0;
  const abrir = (img) => {
    const nombre = img.getAttribute("src").split("/").pop().split("?")[0];   // "familiario-jugando.jpg"
    const v = document.createElement("div");
    v.className = "ventana";
    v.setAttribute("role", "dialog");
    v.innerHTML = `<div class="ventana__barra"><span></span><button type="button" class="ventana__x" aria-label="Cerrar">✕</button></div><img alt="">`;
    v.querySelector("span").textContent = nombre;
    v.querySelector("img").src = img.currentSrc || img.src;
    v.querySelector("img").alt = img.alt;
    document.body.appendChild(v);
    // cada ventana nueva se abre un poco más abajo y a la derecha, como en un computador viejo
    const r = v.getBoundingClientRect(), corrido = (abiertas % 5) * 26;
    v.style.left = Math.max(10, Math.min(innerWidth - r.width - 10, (innerWidth - r.width) / 2 + corrido)) + "px";   // nunca se sale de la pantalla
    v.style.top = Math.max(10, Math.min(innerHeight - r.height - 10, (innerHeight - r.height) / 2 + corrido)) + "px";
    abiertas++;
    v.querySelector(".ventana__x").addEventListener("click", () => { v.remove(); abiertas--; });
    v.addEventListener("pointerdown", () => { v.style.zIndex = 80 + abiertas + Date.now() % 1000; });
    // mover tomándola de la barra (igual que ¿hablemos?)
    const barra = v.querySelector(".ventana__barra");
    barra.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      const rr = v.getBoundingClientRect(), dx = e.clientX - rr.left, dy = e.clientY - rr.top;
      barra.setPointerCapture(e.pointerId);
      const mover = (ev) => { v.style.left = (ev.clientX - dx) + "px"; v.style.top = Math.max(0, ev.clientY - dy) + "px"; };
      const soltar = () => { barra.removeEventListener("pointermove", mover); barra.removeEventListener("pointerup", soltar); };
      barra.addEventListener("pointermove", mover);
      barra.addEventListener("pointerup", soltar);
    });
  };
  document.querySelectorAll(".fam__panel img, .fam__fotos img, .ewu__row img, .ewu__grid img").forEach((img) => {
    img.classList.add("se-abre");
    img.addEventListener("click", () => abrir(img));
  });
  // Esc cierra la última ventana abierta
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const todas = document.querySelectorAll(".ventana");
    if (todas.length) { todas[todas.length - 1].remove(); abiertas--; }
  });

  /* ---------- 4j. OBJETOS FLOTANDO: piezas que flotan alrededor de algo y se pueden arrastrar ---------- */
  // ancla = junto a qué cosa flotan; piezas = [archivo, izquierda en %, arriba en %, giro, ancho]
  const flotar = (ancla, carpeta, piezas, despues = false) => {
    const capa = document.createElement("div");
    capa.className = "flotan";
    capa.setAttribute("aria-hidden", "true");
    ancla.parentElement.style.position = "relative";
    ancla.parentElement.insertBefore(capa, despues ? ancla.nextSibling : ancla);   // en celular van en una franja: antes o después del ancla
    const ubicar = () => { capa.style.top = ancla.offsetTop + "px"; capa.style.height = ancla.offsetHeight + "px"; };
    piezas.forEach(([archivo, x, y, giro, ancho], i) => {
      const f = document.createElement("div");
      f.className = "flota";
      f.style.left = x + "%";
      f.style.top = y + "%";
      if (ancho) f.style.width = `calc(${ancho} * var(--u))`;
      f.style.setProperty("--ancho", ancho || 78);   // en celular el tamaño sale de acá
      f.style.setProperty("--rot", giro + "deg");
      f.style.setProperty("--d", (-i * 0.7) + "s");
      f.innerHTML = `<img src="${carpeta}/${archivo}.png" alt="" draggable="false">`;
      capa.appendChild(f);
      // arrastrar (igual que en cosas que me inspiran)
      f.addEventListener("pointerdown", (e) => {
        const cr = capa.getBoundingClientRect(), fr = f.getBoundingClientRect();
        const dx = e.clientX - fr.left, dy = e.clientY - fr.top;
        f.setPointerCapture(e.pointerId);
        f.classList.add("is-agarrada");
        f.style.zIndex = 10 + Date.now() % 1000;
        const mover = (ev) => { f.style.left = (ev.clientX - cr.left - dx) + "px"; f.style.top = (ev.clientY - cr.top - dy) + "px"; };
        const soltar = () => { f.classList.remove("is-agarrada"); f.removeEventListener("pointermove", mover); f.removeEventListener("pointerup", soltar); };
        f.addEventListener("pointermove", mover);
        f.addEventListener("pointerup", soltar);
      });
    });
    ubicar();
    window.addEventListener("load", ubicar);
    window.addEventListener("resize", ubicar);
    if ("ResizeObserver" in window) new ResizeObserver(ubicar).observe(ancla);   // fotos que cargan tarde (lazy) cambian el alto
    return capa;
  };

  // familiario: figuras del juego a los lados del tablero
  const panel = document.querySelector(".fam__panel");
  if (panel) flotar(panel, "img/figuras", [
    ["mama-3", 9, 8, -8], ["papa-11", 20, 30, 6], ["mascota-5", 8, 55, -4], ["abuela-14", 18, 78, 9],
    ["hijo-7", 80, 12, 7], ["persona-9", 88, 40, -10], ["abuelo-2", 78, 68, 4],
  ]);

  // familiario: la foto del tablero queda sola al medio; unas figuras sueltas a los lados equilibran el espacio
  const fotoFam = document.querySelector(".fam__fotos");
  if (fotoFam) flotar(fotoFam, "img/figuras", [
    ["abuelo-6", 16, 14, 7], ["hijo-12", 26, 58, -6], ["mascota-12", 13, 80, 10],
    ["mama-15", 76, 22, -8], ["persona-4", 85, 64, 5],
  ]).classList.add("flotan--foto");

  // ewu: jengibres y stickers a los lados del texto de arriba
  const cabeza = document.querySelector(".ewu .project__head");
  if (cabeza) flotar(cabeza, "img/ewu-piezas", [
    // en los espacios libres de la ficha: bajo el nombre y en los márgenes
    ["jengibre-2", 18, 62, -10, 90], ["sticker-1", 31, 70, 0, 50], ["jengibre-8", 5, 70, 12, 76],
    ["jengibre-4", 88, 32, 6, 78], ["sticker-3", 86, 80, 0, 50], ["jengibre-6", 93, 62, -8, 68],
  ], true);

  // tachas chiquitas en el pie de cada proyecto: remachan las puntas de las líneas y se clavan al llegar ahí
  document.querySelectorAll(".pie__nav").forEach((nav) => {
    const capa = document.createElement("span");
    capa.className = "pie__tachas";
    capa.setAttribute("aria-hidden", "true");
    ["0 0", "100% 0", "100% 100%", "0 100%"].forEach((pos, i) => {
      const t = document.createElement("img");
      t.src = "img/tacha.png"; t.alt = "";
      const [x, y] = pos.split(" ");
      t.style.left = x; t.style.top = y;
      t.style.animationDelay = i * 0.12 + "s";
      capa.appendChild(t);
    });
    nav.appendChild(capa);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) { capa.classList.add("is-clavadas"); io.disconnect(); }
      }), { threshold: 0.6 });
      io.observe(nav);
    } else capa.classList.add("is-clavadas");
  });

  // between ends: el sitio en vivo se achica para calzar en su espacio
  const vivo = document.querySelector(".be__vivo");
  if (vivo) {
    const pantalla = vivo.querySelector(".be__vivo-pantalla");
    const escalar = () => vivo.style.setProperty("--escala", pantalla.clientWidth / 390);
    escalar();
    window.addEventListener("resize", escalar);
  }

  // colores de la ficha: al hacer clic en un color se copia su código, y dice "copiado" un ratito
  document.querySelectorAll(".sistema__color").forEach((b) => {
    const original = b.innerHTML;
    b.addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.hex).catch(() => {});   // si el navegador no deja copiar, no pasa nada
      b.classList.add("is-copiado");
      b.innerHTML = `<i></i>copiado`;
      setTimeout(() => { b.innerHTML = original; b.classList.remove("is-copiado"); }, 1100);
    });
  });

  /* ---------- 5. PORTADAS QUE REBOTAN (between ends) ---------- */
  // Misma idea que en tu sitio: cada portada rebota en los bordes como el logo del DVD.
  const coverBox = document.querySelector(".be__covers");
  if (coverBox) {
    const covers = [...coverBox.querySelectorAll("img")];
    let items = [];
    const place = () => {
      const W = coverBox.clientWidth, H = coverBox.clientHeight;
      items = covers.map((el) => {
        const s = el.offsetWidth || 54;
        const ang = Math.random() * Math.PI * 2;
        const speed = 18 + Math.random() * 22;              // px por segundo: lento, tranquilo
        return { el, s, x: Math.random() * (W - s), y: Math.random() * (H - s),
                 vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed };
      });
      items.forEach((it) => { it.el.style.transform = `translate(${it.x}px, ${it.y}px)`; });
    };
    place();

    if (!reduceMotion) {
      let visible = false, last = 0, raf = 0;
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000 || 0);
        last = now;
        const W = coverBox.clientWidth, H = coverBox.clientHeight;
        items.forEach((it) => {
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          if (it.x <= 0 || it.x + it.s >= W) { it.vx *= -1; it.x = Math.max(0, Math.min(it.x, W - it.s)); }
          if (it.y <= 0 || it.y + it.s >= H) { it.vy *= -1; it.y = Math.max(0, Math.min(it.y, H - it.s)); }
          it.el.style.transform = `translate(${it.x}px, ${it.y}px)`;
        });
        if (visible) raf = requestAnimationFrame(tick);
      };
      // sólo se anima mientras está en pantalla
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) { last = performance.now(); raf = requestAnimationFrame(tick); }
      }).observe(coverBox);
    }
    // si cambia el tamaño de la ventana, se reparten de nuevo
    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(place, 200); });
  }

  /* ---------- 6. CARGA ENTRE PÁGINAS: ESTRELLA DE TACHAS ---------- */
  // Al ir a otra página la pantalla se pone blanca y se clava una estrella de tachitas plateadas
  // (mi ascii art: cada puntito del braille es una tacha). Si la página nueva se demora, la estrella
  // se queda brillando mientras carga; cuando ya está lista, se desvanece.
  const ESTRELLA = "⊹                            ⣴⡀               ࣪   ⠀⠀⠀⠀\n⠀⠀⠀⠀  𖥔⠀⠀  ⠀⢸⣿⣇⠀⠀⊹⠀⠀⠀⠀⠀⠀ ˖\n       ˖⠀⠀⠀⠀  ⠀⢰⣿⣿⣿⣇⠀⠀⠀⠀⠀⠀ ₊⠀⠀⠀\n⠀⠀⠀⠀⠀⠀⠀  ⢀⣿⣿⠁⢿⣿⣄⠀⠀⠀⠀⠀⠀⠀⠀\n⠶⣶⣿⣿⣿⣿⣿⣿⣿⠃ ⠈⣿⣿⣿⣿⣿⣿⣷⣶⡶⠂\n ࣪ ⠈⠻⣿⣷⣆⡀⠀⠀⠀⠀ ⠀⠀⠀⠀⣠⣾⣿⠟⠃⠀⠀\n⠀⠀⠀⠈⠹⣿⣿⡆⠀⠀⠀⠀⠀⢀⣾⣿⡿⠁⠀⠀⠀⠀\n⠀⠀⠀⠀⠀⣸⣿⡇⠀⠀ ⣀⠀   ⠸⣿⣯⠀⠀⠀⠀⠀⠀   ˖\n     ⊹⠀⠀⣿⣿⣁⣴⣾⣿⣷⣦⣄⢻⣿⡆⠀⠀𖥔⠀\n⠀⠀⠀⠀⢸⣿⣿⡿⠟⠋⠀⠉⠻⢿⣿⣿⣧⠀⠀⠀⠀⠀\n⠀⠀⠀⠀⡿⠟⠉⠀⠀⠀    ˖ ⠀⠀⠀⠈⠛⠿⡄⠀⠀⠀⠀\n⠀⠀⠀⠀⠁⠀⠀ 𖥔 ⠀⠀   ⠀⠀₊";
  const veil = document.createElement("div");
  veil.className = "carga";
  veil.setAttribute("aria-hidden", "true");
  (() => {
    const NS = "http://www.w3.org/2000/svg", BR = [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[0,3],[1,3]];
    const P = 3.2, R = P * 0.42, ESP = 0.32;   // paso entre puntos · radio de cada tacha · ancho de un espacio común
    const tachas = [], brillos = [];
    ESTRELLA.split("\n").forEach((fila, y) => {
      let col = 0;
      for (const ch of fila) {
        const v = ch.codePointAt(0) - 0x2800;
        if (ch === " ") { col += ESP; continue; }
        if (v >= 0 && v < 256) BR.forEach(([dx, dy], i) => { if (v >> i & 1) tachas.push([(col * 2 + dx) * P, (y * 4 + dy) * P]); });
        else if (ch.trim()) brillos.push([col * 2 * P, (y * 4 + 3) * P, ch]);   // ⊹ 𖥔 ˖ ₊ : destellos alrededor
        col += 1;
      }
    });
    const xs = tachas.map(p => p[0]).concat(brillos.map(p => p[0])), ys = tachas.map(p => p[1]);
    const x0 = Math.min(...xs) - 6, y0 = Math.min(...ys) - 10, w = Math.max(...xs) - x0 + 12, h = Math.max(...ys) - y0 + 14;
    const cx = tachas.reduce((t, p) => t + p[0], 0) / tachas.length, cy = tachas.reduce((t, p) => t + p[1], 0) / tachas.length;
    let html = `<defs><radialGradient id="carga-plata" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#c9cbd0"/><stop offset="1" stop-color="#6d7077"/></radialGradient></defs>`;
    tachas.forEach(([x, y]) => {
      const d = Math.hypot(x - cx, y - cy);   // desde el centro hacia las puntas
      html += `<circle cx="${x + R}" cy="${y + R}" r="${R}" fill="url(#carga-plata)" style="--d:${(d * 0.0045).toFixed(3)}s"/>`;
    });
    brillos.forEach(([x, y, ch], i) => { html += `<text x="${x}" y="${y}" style="--d:${(i * 0.37).toFixed(2)}s">${ch}</text>`; });
    veil.innerHTML = `<svg viewBox="${x0} ${y0} ${w} ${h}" width="${w}" height="${h}">${html}</svg>`;
  })();
  document.body.appendChild(veil);

  const KEY = "sofme-veil";
  let fromVeil = false;
  try { fromVeil = sessionStorage.getItem(KEY) === "1"; sessionStorage.removeItem(KEY); } catch (e) {}
  if (fromVeil && !reduceMotion) {
    // llego desde otra página: la estrella ya está clavada; se va cuando la página terminó de cargar
    veil.classList.add("is-on", "is-clavada");
    const irse = () => { veil.classList.add("is-saliendo"); setTimeout(() => veil.classList.remove("is-on", "is-clavada", "is-saliendo"), 450); };
    const t0 = performance.now();
    const listo = () => setTimeout(irse, Math.max(0, 260 - (performance.now() - t0)));   // que alcance a verse un ratito
    if (document.readyState === "complete") listo();
    else { window.addEventListener("load", listo, { once: true }); setTimeout(irse, 4000); }   // por si algo no termina nunca
  }

  const leaveTo = (go) => {
    if (reduceMotion) return go();
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    veil.classList.remove("is-clavada", "is-saliendo");
    veil.classList.add("is-on");
    setTimeout(go, 520);   // lo que demoran en clavarse las tachas
    setTimeout(() => veil.classList.remove("is-on"), 4000);   // por si la página no cambia
  };
  window.__sofmeLeave = leaveTo;   // lo usa el botón volver

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
    const href = a.getAttribute("href");
    if (!/\.html(\?|#|$)/.test(href) || /^[a-z]+:/i.test(href)) return;   // sólo páginas de este sitio
    e.preventDefault();
    leaveTo(() => { location.href = href; });
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) { veil.classList.remove("is-on", "is-clavada", "is-saliendo"); try { sessionStorage.removeItem(KEY); } catch (err) {} }
  });

  /* ---------- 8. FAMILIARIO: ARMA TU FAMILIA ---------- */
  // Figuras dibujadas en SVG como en el juego real (línea negra gruesa, cabeza + cuerpo),
  // "vestidas" con uno de los 18 patrones. El tablero muestra los huecos grises de la
  // familia convencional: lo que nadie llena queda vacío, igual que en el museo.
  const juego = document.querySelector(".fam-juego");
  if (juego) {
    // proporciones medidas de tus figuras de Figma (cabeza, grosor de línea, cuerpo)
    const CAB = [[60, 25, 24]];
    const FIGURAS = {
      papa:    { label: "papá",    head: CAB, body: "M2 76 H118 L60 174 Z" },
      mama:    { label: "mamá",    head: CAB, body: "M60 70 L118 172 H2 Z" },
      hijo:    { label: "hij@",    head: CAB, body: "M31 72 H89 L118 122 L89 172 H31 L2 122 Z" },
      abuelo:  { label: "abuelo",  head: CAB, body: "M6 72 H114 V172 H6 Z" },
      abuela:  { label: "abuela",  head: CAB, body: "M6 72 H114 V142 Q114 172 84 172 H36 Q6 172 6 142 Z" },
      persona: { label: "persona", head: CAB, body: "M60 172 C20 144 2 120 6 98 C10 74 44 68 60 93 C76 68 110 74 114 98 C118 120 100 144 60 172 Z" },
      mascota: { label: "mascota", head: [[30, 92, 13], [60, 76, 13], [90, 92, 13]], body: "M6 120 Q6 110 16 110 H104 Q114 110 114 120 V162 Q114 172 104 172 H16 Q6 172 6 162 Z" },
    };
    const NS = "http://www.w3.org/2000/svg";
    const nuevo = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
    // patron = número (relleno), null (blanco) o "hueco" (contorno gris, sin relleno)
    const figuraSVG = (tipo, patron) => {
      const f = FIGURAS[tipo];
      const hueco = patron === "hueco";
      const linea = hueco ? "#c4c4c4" : "#000";
      const grosor = hueco ? 4 : 5.5;
      const svg = nuevo("svg", { viewBox: "-4 -4 128 182", "aria-hidden": "true", "shape-rendering": "geometricPrecision" });
      svg.appendChild(nuevo("path", {
        d: f.body, fill: hueco ? "none" : patron ? `url(#pat-${patron})` : "#fff",
        stroke: linea, "stroke-width": grosor, "stroke-linejoin": "round",
      }));
      f.head.forEach(([cx, cy, r]) => svg.appendChild(nuevo("circle", {
        cx, cy, r, fill: hueco ? "none" : "#fff", stroke: linea, "stroke-width": grosor,
      })));
      return svg;
    };

    // las figuras son tus imágenes exportadas de Illustrator (img/figuras/tipo-patrón.png);
    // si falta alguna combinación, se dibuja en SVG con el patrón
    const FALTAN = new Set(["mascota-9"]);
    // tamaño real de cada imagen (px), para que todas queden a la misma escala dentro de la caja
    const TAM = { mama: [121, 177], papa: [123, 179], hijo: [121, 177], abuelo: [107, 177], abuela: [107, 177], persona: [118, 170], mascota: [134, 139] };
    const imagenFigura = (src, tipo) => {
      const img = document.createElement("img");
      const [w, h] = TAM[tipo];
      img.src = src; img.alt = ""; img.draggable = false;
      img.style.width = (w / 124.4) * 100 + "%";
      // la mascota se apoya abajo, como en el juego; el resto va centrada
      img.style.top = tipo === "mascota" ? 100 - (h / 177) * 100 + "%" : (100 - (h / 177) * 100) / 2 + "%";
      return img;
    };
    const figuraArte = (tipo, patron) =>
      FALTAN.has(`${tipo}-${patron}`) ? figuraSVG(tipo, patron) : imagenFigura(`img/figuras/${tipo}-${patron}.png`, tipo);

    const boxFiguras = juego.querySelector(".fam-juego__figuras");
    const boxPatrones = juego.querySelector(".fam-juego__patrones");
    const tablero = juego.querySelector(".fam-juego__tablero");
    let tipoSel = "hijo", patronSel = 1;

    Object.entries(FIGURAS).forEach(([tipo, f]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", tipo === tipoSel);
      b.dataset.tipo = tipo;
      const icono = tipo === "persona" ? figuraSVG(tipo, null) : Object.assign(document.createElement("img"), { src: `img/figuras/icono-${tipo}.png`, alt: "" });
      b.append(icono, document.createTextNode(f.label));
      boxFiguras.appendChild(b);
    });
    // mismo orden que la lámina: cada columna es un color
    const orden = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) orden.push(c * 3 + r + 1);
    for (const i of orden) {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", i === patronSel);
      b.setAttribute("aria-label", `patrón ${i}`);
      b.dataset.patron = i;
      b.style.backgroundImage = `url(img/patrones/p${i}.png)`;
      boxPatrones.appendChild(b);
    }
    const marcar = (box, attr, val) => box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-checked", b.dataset[attr] == val));
    boxFiguras.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; tipoSel = b.dataset.tipo; marcar(boxFiguras, "tipo", tipoSel); });
    boxPatrones.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; patronSel = +b.dataset.patron; marcar(boxPatrones, "patron", patronSel); });

    /* --- huecos: la familia convencional (mamá △, papá ▽ y dos hij@s) dibujada en gris --- */
    let huecos = [];
    const dibujarHuecos = () => {
      tablero.querySelectorAll(".fam-hueco").forEach((h) => h.remove());
      huecos = [];
      const W = tablero.clientWidth, H = tablero.clientHeight;
      const fw = parseFloat(getComputedStyle(tablero).getPropertyValue("--fig")) || 52;
      const fh = fw * 182 / 128;
      const slotW = fw * 2 + fw * 0.95, slotH = fh * 2 + fh * 0.35;
      const cols = Math.max(1, Math.floor(W / slotW)), rows = Math.max(1, Math.floor(H / slotH));
      const gapX = (W - cols * slotW) / cols, gapY = (H - rows * slotH) / rows;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x0 = gapX / 2 + c * (slotW + gapX) + slotW / 2;
        const y0 = gapY / 2 + r * (slotH + gapY) + slotH / 2;
        const dx = fw * 0.56, dy = fh * 0.54;
        [["mama", x0 - dx, y0 - dy], ["papa", x0 + dx, y0 - dy], ["hijo", x0 - dx, y0 + dy], ["hijo", x0 + dx, y0 + dy]]
          .forEach(([tipo, x, y]) => {
            const el = document.createElement("div");
            el.className = "fam-hueco";
            el.style.left = (x / W) * 100 + "%";
            el.style.top = (y / H) * 100 + "%";
            el.appendChild(figuraSVG(tipo, "hueco"));
            tablero.prepend(el);
            huecos.push({ tipo, x: (x / W) * 100, y: (y / H) * 100 });
          });
      }
    };

    /* --- figuras puestas (posición en %, así se adapta a cualquier pantalla) --- */
    const puestas = [];
    const ocupado = (h, salvo) => puestas.some((el) => el !== salvo && Math.abs(parseFloat(el.style.left) - h.x) < 0.5 && Math.abs(parseFloat(el.style.top) - h.y) < 0.5);
    // si la figura cae cerca de su hueco (mamá en mamá, etc.), se acomoda justo encima
    const acomodar = (el, tipo) => {
      const W = tablero.clientWidth, H = tablero.clientHeight;
      const fw = el.offsetWidth || 52;
      const x = parseFloat(el.style.left), y = parseFloat(el.style.top);
      let mejor = null, dist = fw * 0.9;
      huecos.forEach((h) => {
        if (h.tipo !== tipo || ocupado(h, el)) return;
        const d = Math.hypot(((h.x - x) / 100) * W, ((h.y - y) / 100) * H);
        if (d < dist) { dist = d; mejor = h; }
      });
      if (mejor) { el.style.left = mejor.x + "%"; el.style.top = mejor.y + "%"; }
    };
    const poner = (tipo, patron, x, y, conBrillo = true) => {
      const el = document.createElement("div");
      el.className = "fam-fig";
      el.dataset.tipo = tipo;
      el.style.left = x + "%";
      el.style.top = y + "%";
      el.setAttribute("aria-label", `${FIGURAS[tipo].label} con patrón ${patron}`);
      el.appendChild(figuraArte(tipo, patron));
      tablero.appendChild(el);
      puestas.push(el);
      acomodar(el, tipo);
      if (conBrillo && !reduceMotion) {
        const r = el.getBoundingClientRect();
        sparkle(r.left + r.width / 2, r.top + r.height / 3, 5);
      }
      return el;
    };
    const porcentaje = (e) => {
      const r = tablero.getBoundingClientRect();
      return {
        x: Math.min(96, Math.max(4, ((e.clientX - r.left) / r.width) * 100)),
        y: Math.min(92, Math.max(8, ((e.clientY - r.top) / r.height) * 100)),
      };
    };

    // tocar el tablero = poner figura; arrastrar una figura = moverla
    let arrastrando = null, movido = false;
    tablero.addEventListener("pointerdown", (e) => {
      const fig = e.target.closest(".fam-fig");
      if (!fig) return;
      arrastrando = fig; movido = false;
      fig.classList.add("is-dragging");
      tablero.setPointerCapture(e.pointerId);
      tablero.appendChild(fig);
      e.preventDefault();
    });
    tablero.addEventListener("pointermove", (e) => {
      if (!arrastrando) return;
      movido = true;
      const p = porcentaje(e);
      arrastrando.style.left = p.x + "%";
      arrastrando.style.top = p.y + "%";
    });
    const soltar = () => {
      if (!arrastrando) return;
      arrastrando.classList.remove("is-dragging");
      acomodar(arrastrando, arrastrando.dataset.tipo);
      arrastrando = null;
    };
    tablero.addEventListener("pointerup", soltar);
    tablero.addEventListener("pointercancel", soltar);
    tablero.addEventListener("click", (e) => {
      if (e.target.closest(".fam-fig")) return;
      const p = porcentaje(e);
      poner(tipoSel, patronSel, p.x, p.y);
    });
    tablero.addEventListener("dblclick", (e) => {
      const fig = e.target.closest(".fam-fig");
      if (!fig || movido) return;
      fig.remove();
      puestas.splice(puestas.indexOf(fig), 1);
    });
    tablero.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); poner(tipoSel, patronSel, 40 + Math.random() * 20, 40 + Math.random() * 20); }
    });

    // acciones
    const azar = () => {
      const tipos = Object.keys(FIGURAS);
      const libres = huecos.filter((h) => !ocupado(h));
      const n = 2 + ((Math.random() * 4) | 0);
      for (let i = 0; i < n; i++) {
        const h = libres.length && Math.random() < 0.7 ? libres.splice((Math.random() * libres.length) | 0, 1)[0] : null;
        const tipo = h ? h.tipo : tipos[(Math.random() * tipos.length) | 0];
        const x = h ? h.x : 8 + Math.random() * 84, y = h ? h.y : 12 + Math.random() * 76;
        setTimeout(() => poner(tipo, 1 + ((Math.random() * 18) | 0), x, y, i === n - 1), i * 90);
      }
    };
    juego.querySelector(".fam-juego__acciones").addEventListener("click", (e) => {
      const accion = e.target.closest("button")?.dataset.accion;
      if (accion === "deshacer") { const el = puestas.pop(); if (el) el.remove(); }
      if (accion === "limpiar") { puestas.splice(0).forEach((el) => el.remove()); }
      if (accion === "azar") azar();
    });

    dibujarHuecos();
    // ejemplo de partida: una sola familia, el resto del tablero queda vacío para jugar
    const h = huecos;
    if (h.length >= 4) {
      poner("mama", 13, h[0].x, h[0].y, false);
      poner("papa", 4, h[1].x, h[1].y, false);
      poner("hijo", 1, h[2].x, h[2].y, false);
      poner("hijo", 7, h[3].x, h[3].y, false);
    }

    let rt2;
    window.addEventListener("resize", () => { clearTimeout(rt2); rt2 = setTimeout(dibujarHuecos, 200); });
  }
})();

/* =========================================================
   PESTAÑA DEL NAVEGADOR: el título se vuelve ascii art solo
   una ola de símbolos (@ # H = :) recorre las letras y el
   título vuelve a leerse; si te vas a otra pestaña: "¿vuelves? ⭒"
   ========================================================= */
(() => {
  const base = document.title;
  const letras = [...base];
  const rampa = ["@", "#", "H", "=", ":"];      // de más denso a más suave
  const ANCHO = rampa.length;
  let p = -ANCHO, pausa = 0, fuera = false;

  const pintar = () => {
    if (fuera) return;
    if (pausa > 0) { pausa--; return; }
    document.title = letras.map((c, k) => {
      if (c === " ") return " ";
      const d = Math.abs(k - p);
      return d < ANCHO ? rampa[d] : c;
    }).join("");
    p++;
    if (p > letras.length + ANCHO) { p = -ANCHO; pausa = 20; document.title = base; }   // ~2,4 s legible
  };
  setInterval(pintar, 120);
  document.addEventListener("visibilitychange", () => {
    fuera = document.hidden;
    document.title = fuera ? "¿vuelves? ⭒" : base;
  });
})();
