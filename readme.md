# Bitácora / Portafolio — sof.me

**Sofíe Matus**

> Este README lo ordenó **Claude (IA)** a partir de mi bitácora original: juntó lo que yo había escrito, sacó el código repetido y agregó lo más importante que fui pidiendo durante el proyecto.

Link figma: https://www.figma.com/design/ObKZKYKrlAGHDHDiv9G2FQ/portafolio?node-id=4-5&t=LHoLE5P2Awa4Iusx-1

Link portafolio: https://sofi3matus.github.io/portafolio/


---

## Sobre el proyecto

Mi proyecto se trata de hacer mi portafolio web, con proyectos que he hecho durante la carrera y también incluyendo (aún no lo tengo bien claro) uno o dos fuera de la universidad.
En el portafolio, fuera de los proyectos, incluyo una breve descripción acerca de mí, de lo que he hecho y lo que me gusta hacer o me llama la atención. La idea es hacerlo muy propio.

## Cómo está armado

Cada sección es una página distinta y desde el inicio te redirige:

```
index.html          ← inicio (lista de proyectos, ascii, hablemos :))
sobre-mi.html
ewu.html
between-ends.html
familiario.html
styles.css          ← estilos de todas las páginas (desktop, tablet y celular)
script.js           ← cursor, ascii, franjas, volver, portadas
img/                ← imágenes (img/covers/ son las portadas de between ends)
fonts/              ← tipografías
assets/             ← la espada del cursor
```

## Tipografías

* **Logo (sof.me) y firma** - Pretty on the inside (poti)
* **Bajadas, subtítulos, textos y ascii** - BlinkMacSystemFont
* **Textos breves y títulos de proyecto** - Jrug Punk
* **Franjas de abajo** (hablemos :), ewu ginger, etc.) - mieszkanie9
* **Botón "ver más" de between ends** - ProggyClean

## Colores

Todo en `#000000`: al 100% en títulos y franjas, y al 50% en los hover del menú, el logo y la lista (como está en mi UI kit).

## Referencias portafolio (posibilidades y el por qué)

* https://sadti.xyz/ — interactividad, jerarquías, la forma en que está dividido cada proyecto, tipografías. De aquí saqué cómo se mueven las franjas de abajo.
* https://gougoucore.com/ — simple pero atractiva, vuelve a estar dividido por proyecto y te redirige hacia aquello. Tipografías y diagramación.
* https://elimarigodesign.com/ — tipo de interactividad, texturas, modo de redirigir.
* https://thefolioarchivo.com/ — tipografía, divisiones.
* https://matthewvla.ch/ — la manera en que está todo diagramado y cómo van apareciendo los trabajos cuando uno aprieta. Tipografía mono, diseño simplista.
* https://www.radelica.com/ — el cursor: una imagen que sigue al mouse y va girando. Lo quise igual pero con mi espada.

---

# Bitácora

## 15 nov 2026

**¿Qué hice en el sitio?**

Armé todo el diseño en figma (desktop, mobile y un UI kit con colores, tipografías y componentes con sus hover). Le pedí al agente que me pasara la página de figma a código html y css.

**¿Qué dificultades tuve y cómo las resolví?**

* El código que me dio el agente no estaba ni un 50% parecido a lo mío, por lo tanto empecé a ocupar Claude.
* Intenté conectarme de figma a VS code con un figma MCP server pero tampoco se pudo.
* Quise cambiar el cursor inspirándome en radelica. Inspeccioné la página y encontré esto: `<div id="radelica-custom-cursor" style="opacity: 0; transform: translate3d(836px, 51px, 0px) rotate(0deg);"></div>`, entonces quise copiar lo mismo pero con un cursor distinto (una espada).
* Recursos: IA (claude) e inspeccionar elemento en el navegador.

**¿Qué aprendí?**

Que si solo mando el link de figma la IA no puede verlo si no tiene acceso, hay que mandarle imágenes, tipografías y textos. Y que inspeccionando otras páginas se puede entender cómo hacen sus efectos.

## 22 nov 2026

**¿Qué hice en el sitio?**

Volví a pasar todo el figma a html, css y js pero ahora con mis tipografías, imágenes y grabaciones de las animaciones, y quedó mucho más parecido. Agregué la espada de cursor, el ascii que se transforma, las franjas que se mueven abajo, los hover del UI kit y el botón de volver. Separé todo en páginas distintas y lo hice responsive con media queries.

**¿Qué dificultades tuve y cómo las resolví?**

* El figma MCP se bloqueó porque llegué al límite del plan gratis, así que exporté las imágenes de cada frame y se las mandé directo.
* El gif de las portadas de between ends pesaba 160 MB. Primero lo pasamos a video pero se veía borroso; al final ocupamos la misma animación de mi página de between ends (las portadas rebotando con js) y quedó mucho más liviano y nítido.
* Había fotos que se pisaban con el botón de volver y palabras huérfanas; se fue revisando en distintos tamaños de pantalla hasta que no quedó nada encima.
* Recursos: IA (claude), inspeccionar elemento, mi figma y mi página de between ends.

**¿Qué aprendí?**

* A poner tipografías propias con `@font-face`.
* A usar media queries para que se vea bien en celular, tablet y computador.
* Que una animación hecha con código pesa mucho menos que un gif o un video.
* Que `text-wrap: pretty` ayuda a que no queden palabras solas al final.
* Que existe `prefers-reduced-motion`, para las personas que prefieren menos movimiento.

## 23 nov 2026

**¿Qué hice en el sitio?**

* Actualicé familiario con lo nuevo de figma: el tablero más grande y abajo dos fotos de cuando lo expusimos. Saqué los escaneos del celular porque se veían muy pobres.
* Arreglé que no quedaran viudas en ningún texto.
* Hice la versión mobile como en mi figma y después la dejé centrada y un poco más grande.
* Dejé el botón de volver fijo en las páginas.

**¿Qué dificultades tuve y cómo las resolví?**

* Quedaba una palabra sola en un texto en celular ("tuve."), se arregló uniendo las dos últimas palabras de cada párrafo con un espacio que no se corta.
* Aparecieron choques en tamaños de tablet chica que no habíamos revisado, así que agregamos una media query solo para ese rango.
* Recursos: IA (claude).

**¿Qué aprendí?**

* Que hay que revisar varios tamaños de pantalla y no solo celular y computador, porque en los del medio igual se rompen cosas.
* Que existe el espacio que no se corta (`&nbsp;`) para que dos palabras siempre queden juntas.
* Que se puede medir todo en px del frame de figma (desktop y mobile) para que se vea igual en cualquier pantalla.

---

# Consultas IA — primera versión

Esta era la versión con flores, proyectos en grilla y todo en una sola página. Dejo solo lo importante de cada consulta para no repetir el archivo entero.

## Consulta IA: crear el html/css/js

**Prompt usado:**
> Puedes pasar esta página a html, css y javascript. soy estudiante de diseño y quiero que me expliques, como también quiero agregar un cursor, dime si te tengo que mandar las imágenes o así está bien.

(esto lo había mandado antes pero no sirvió debido a que había mandado sólo el link de figma y no se pudo dar acceso)

> Agregué las tipografías como también imágenes, una grabación y una captura de pantalla de los componentes, es sólo el home, la primera página.

**Código después:**
```html
<header>
  <h1><a href="#">sof.me</a></h1>
  <nav aria-label="Principal">
    <a href="#proyectos">Proyectos</a>
    <a href="#contacto">Contacto</a>
    <a href="#sobre-mi">Sobre mí</a>
  </nav>
</header>
```
```css
@font-face { font-family: "Blink";      src: url("../fonts/BlinkMacSystemFont.ttf"); }
@font-face { font-family: "JRUG";       src: url("../fonts/JRUG_PUNK.ttf"); }
@font-face { font-family: "Poti";       src: url("../fonts/poti.ttf"); }
@font-face { font-family: "Mieszkanie"; src: url("../fonts/mieszkanie9.otf"); }
```

## Consulta IA: crear cursor

**Prompt usado:**
> Quiero que el cursor sea esta imagen también y que el hablemos vaya rotando y nunca se quite de la pantalla, que esté completo siempre. Podrías mandarme el código de nuevo

**Código después:**
```js
const cursor = document.querySelector('#cursor');

document.addEventListener('mousemove', (evento) => {
  cursor.style.opacity = 1;
  cursor.style.transform = `translate3d(${evento.clientX}px, ${evento.clientY}px, 0)`;
});

document.addEventListener('mouseleave', () => {
  cursor.style.opacity = 0;
});
```
```css
footer a {
  position: fixed;   /* "hablemos :)" nunca se quita de la pantalla */
  left: 0;
  right: 0;
  bottom: 0.5rem;
}
```

## Consulta IA: correcciones del código (franja y colores)

La IA me explicó que esa animación se llama **marquee** o ticker: una franja con texto repetido que se mueve sin parar. Como el texto está dos veces, al moverse la mitad (`-50%`) vuelve al inicio y no se nota el salto.

**Prompt usado:**
> la tipografía no está bien puesta como también los códigos de color, tienen que estar todos en #000000 pero de un 50%, te volví a mandar la imagen en png de las flores y el hablemos que está con la tipografía mieszkanie9

**Código después:**
```css
:root {
  --color: rgb(0 0 0 / 50%);   /* #000000 al 50% */
  --negro: #000;
}

footer a { font-family: "Mieszkanie", cursive; }

@keyframes desplazar {
  to { transform: translateX(-50%); }
}
```

## Consulta IA: flores, ascii, imágenes y jrug punk

**Prompt usado:**
> como puedo poner que las flores se vean en un 50% de opacidad? y lo otro, como puedo poner que al hacer click en la estrella de ascii art se convierta en [el segundo ascii] de modo hover? cómo puedo hacer tambien que cuando al hacer click en las imagenes se pongan un poco mas grandes de modo hover también? por ultimo, quiero que la tipografia jrug punk tenga 100% negro y sólo la parte de abajo tenga 50% (que va con la tipografía mac)

**Código después:**
```css
main > img { opacity: 0.5; }                     /* flores al 50% */

#sobre-mi pre:hover span:first-child { opacity: 0; }   /* la estrella se esconde */
#sobre-mi pre:hover span:last-child  { opacity: 1; }   /* aparece el segundo ascii */

figure img:hover { transform: scale(1.05); }     /* las imágenes crecen un poco */

figcaption      { color: var(--negro); }         /* jrug punk al 100% */
figcaption span { color: var(--color); }         /* la de mac al 50% */
```

## Consulta IA: link playlist y sombreado

**Prompt usado:**
> Puedes hacer que el link de portafolio tenga sombreado de esta manera y también lleve a este link https://open.spotify.com/playlist/3FNJq9FZgzpYKLD7PkDErb [...] acá esta flores. puedes hacer también que lo de proyectos redirija hacia abajo de manera smooth?

**Código después:**
```css
html { scroll-behavior: smooth; }

#sobre-mi p a:hover {
  text-shadow: 0 0.4em 0.4em rgb(0 0 0 / 35%);
}
```

## Consulta IA: correcciones (between ends, pixel art y franja)

**Prompt usado:**
> Puedes hacer que between ends no choque con el texto cuando se haga el efecto hover? y lo otro, puedes hacer que el pixel art esté con la tipografia blinkmacsystemfont? y que esté en un tamaño de 24, como también puedes igualar la parte de abajo tal cual como está en figma? la animación está bien, pero el texto de abajo está en 50% y yo lo quiero en 100% de negro, lo otro es que el escucha mientras ves mi portafolio quiero que ese sombreado sea solo al pasar el cursor

**Código después:**
```css
figure img { transform-origin: bottom; }   /* crece hacia abajo y no choca con el texto */

#sobre-mi pre { font-size: 1.389vw; }      /* 24px en un frame de 1728px */

footer a { color: var(--negro); }          /* franja al 100% */
```

---

# Consultas IA — versión actual

## Consulta IA: pasar el figma a código

**Prompt usado:**
> puedes pasar este figma a código html/css/js, eso sí, sólo la versión desktop y que sea responsive, con las versiones para celular también en los códigos (media queries) y puedes poner esto de cursor.

> no quedó igual la página html/css/js a lo que está hecho en figma

(le mandé las imágenes de cada frame, las tipografías y grabaciones de las animaciones)

**Código después:**
```css
:root {
  /* 1 px de figma: todo escala igual que mi frame de 1728px */
  --u: calc(min(100vw, 1728px) / 1728);
}

.hero__list li:nth-child(1) { left: calc(220 * var(--u)); top: calc(262 * var(--u)); }
```

* **Aceptado:** medir todo en px de figma para que quede igual a mi diseño.
* **Rechazado:** la primera versión con tipografías de google y cajas grises en vez de fotos.

## Consulta IA: media queries

**Prompt usado:**
> que sea responsive, con las versiones para celular también en los códigos (media queries)

**Código después:**
```css
/* tablet */
@media (max-width: 1024px) { /* ... */ }

/* tablet chica */
@media (min-width: 641px) and (max-width: 900px) {
  .project { padding-top: 130px; }
}

/* celular */
@media (max-width: 640px) { /* ... */ }

/* pantallas sin mouse: los textos de las fotos se ven siempre */
@media (hover: none) {
  .about__img figcaption { position: static; opacity: 1; }
}

/* para quien pidió menos movimiento */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

## Consulta IA: versión mobile

**Prompt usado:**
> puedes hacer que la versión mobile se corra y se centre y esté un poco más grande en versión mobile

**Código después:**
```css
@media (max-width: 640px) {
  /* 1 px del frame mobile de figma (440 px de ancho) */
  :root { --m: calc(100vw / 440); }

  /* todo centrado y más grande */
  .listen        { left: 50%; transform: translateX(-50%); font-size: calc(19 * var(--m)); }
  .braille--left { left: 50%; translate: -50% 0; font-size: calc(21 * var(--m)); }
  .hero__list    { font-size: calc(42 * var(--m)); }
  .hero__list li { left: 50% !important; translate: -50% 0; }
}
```

* **Aceptado:** el inicio en celular centrado, más grande y con menos espacio vacío.

## Consulta IA: ascii que se transforma

**Prompt usado:**
> ese se convierte a [segundo ascii] y está en tipografía blinkmacsystem en 24 en desktop

**Código después:**
```js
// cada caracter cambia en un momento distinto, pasando por puntitos braille al azar
target.forEach((row, i) => row.forEach((ch, j) => {
  if (t >= delays[i][j] + 120) current[i][j] = ch;
  else if (t >= delays[i][j]) current[i][j] = NOISE[(Math.random() * NOISE.length) | 0];
}));
```

## Consulta IA: cursor más atractivo

**Prompt usado:**
> que la espada tenga un efecto más atractivo como en radelica por ejemplo

**Código después:**
```js
x += (mx - x) * 0.55;   // sigue al mouse con un poco de peso
y += (my - y) * 0.55;
const target = Math.max(-38, Math.min(38, dx * 1.8)) + (hovering ? -14 : 0);
blade.style.transform = `rotate(${BASE + tilt + swing}deg) scale(${scale})`;
```

* **Aceptado:** que se incline según hacia dónde la muevo, un brillo en la hoja al pasar por los links y una estela de puntitos braille.
* **Rechazado:** la estela de estrellitas de colores, no iba con mi blanco y negro.

## Consulta IA: franjas como sadti

**Prompt usado:**
> https://sadti.xyz/ que sean como esta página las animaciones de abajo, en el sentido del movimiento y que no se acelere tanto

**Código después:**
```css
/* de izquierda a derecha, sin acelerar */
@keyframes marquee { from { transform: translateX(-50%); } to { transform: translateX(0); } }
```
```js
const MARQUEE_SPEED = 60;   // misma velocidad en cualquier pantalla
track.style.animationDuration = (track.scrollWidth / 2 / MARQUEE_SPEED) + "s";
```

* **Aceptado:** hablemos solo en el inicio, en mieszkanie9 a 24.

## Consulta IA: páginas separadas y volver

**Prompt usado:**
> quiero que esté todo en distintas páginas (sobre mí, familiario, between ends, etc) refiriendome a que redirija

> puedes hacer que el volver atrás este en todas las páginas, obviamente que menos en la primera

> puedes hacer que el volver se mantenga fijo en las páginas

**Código después:**
```html
<a class="back-star" href="index.html" aria-label="Volver atrás">
  <pre class="back-star__art" aria-hidden="true">⠀⠀⠀⣆⠀⠀⠀
⠀⠀⢀⣿⡀⠀⠀
⠤⠶⣿⣿⣿⠶⠤
⠀⠀⠈⣿⠁⠀⠀
⠀⠀⠀⠏⠀⠀⠀</pre>
  <span class="back-star__label">volver</span>
</a>
```
```css
.back-star { position: fixed; }   /* queda arriba a la izquierda mientras bajo */
```

* **Aceptado:** la estrella en ascii que se deshace en puntitos, va con lo que ya tenía.
* **Rechazado:** la estampilla negra tipo radelica, no tenía mi estilo.
* **Aceptado:** la transición en braille al entrar y salir de las páginas.
* **Rechazado:** que las fotos aparecieran en puntitos al bajar, era demasiado.

## Consulta IA: hover del UI kit

**Prompt usado:**
> mira, en la página no está hover como lo que puse en figma, de los textos que tengo

**Código después:**
```css
.topbar__nav a:hover,
.hero__list a:hover { color: rgba(0, 0, 0, .5); }

.about__img figcaption { opacity: 0; transition: opacity .25s; }
.about__img:hover figcaption { opacity: 1; }
```

* **Aceptado:** la vista previa de cada proyecto al pasar por la lista y los textos bajo las fotos de sobre mí.

## Consulta IA: portadas de between ends

**Prompt usado:**
> puedes hacer tu misme que se muestre esta página o la animacion en especifico de las portadas de disco en la parte de between ends del principio y reemplazar para que no se vea el gif horrible que está

**Código después:**
```js
items.forEach((it) => {
  it.x += it.vx * dt;
  it.y += it.vy * dt;
  if (it.x <= 0 || it.x + it.s >= W) it.vx *= -1;   // rebota como el logo del dvd
  if (it.y <= 0 || it.y + it.s >= H) it.vy *= -1;
  it.el.style.transform = `translate(${it.x}px, ${it.y}px)`;
});
```

* **Aceptado:** las 22 portadas pesan 1.3 MB, nada que ver con el gif de 160 MB.

## Consulta IA: familiario, huérfanas y viudas

**Prompt usado:**
> que no queden huerfanas en ningun lado y que no se pasen a llevar las gráficas

> podrías agregar a los códigos lo nuevo agregado a figma de familiario, adjunto imágenes, procurar que no hayan viudas

**Código después:**
```css
p, figcaption, .project__desc { text-wrap: pretty; }
figcaption { text-wrap: balance; }
```
```js
// la última palabra va unida a la anterior con un espacio que no se corta
const i = t.lastIndexOf(" ");
last.data = t.slice(0, i) + " " + t.slice(i + 1);
```

* **Aceptado:** el tablero de familiario más grande y las dos fotos abajo, igual que en figma.
* **Aceptado:** sacar los escaneos del celular.

## Consulta IA: familiario interactivo

**Prompt usado:**
> puedes hacer que todos estos elementos de alguna manera convivan en el lugar de familiario y que sea interactivo, quizá un gif o que se muevan estos como para que la gente pueda agregarlos y tengan distintas opciones de patrones, o bien darles la opcion con el icono y que ahi aparezcan para seleccionar

(le mandé las figuras de papá, mamá, hij@, abuelo, abuela y mascota, y la lámina con los 18 patrones)

**Código después:**
```html
<!-- cada patrón (una emoción) se usa como relleno de las figuras -->
<pattern id="pat-1" patternUnits="userSpaceOnUse" width="26" height="26">
  <image href="img/patrones/p1.png" width="26" height="26"/>
</pattern>
```
```js
// tocar el tablero pone la figura elegida, con el patrón elegido
tablero.addEventListener("click", (e) => {
  if (e.target.closest(".fam-fig")) return;
  const p = porcentaje(e);
  poner(tipoSel, patronSel, p.x, p.y);
});
```

* **Aceptado:** un tablero como el del museo donde la gente elige una figura y un patrón, la pone y la arrastra para acercarla o alejarla.
* **Aceptado:** no hizo falta mandar todas las variaciones como imágenes: las figuras se dibujan con código y se rellenan con el patrón elegido.
* **Aceptado:** botones de deshacer, al azar y limpiar, y doble click para sacar una figura.

## Consulta IA: el vacío, figuras nítidas y fotos del museo

**Prompt usado:**
> hay otra cosa que no notaste, es el vacio que queda dentro como cuando la persona solo pone a una persona dentro de la familia convencional, lo otro es que no se ve muy nitido los personajes, te mando un. ejemplo de 20 ya que es lo unico que me deja mandar, y lo otro, es que mejor poner de menor tamaño las imagenes en el museo o bien darles algun tratamiento de imagen para que se vean mas nitidas

**Código después:**
```js
// el tablero dibuja en gris la familia convencional (mamá, papá y dos hij@s);
// si nadie la llena, el hueco queda vacío, igual que en el afiche
[["mama", x0 - dx, y0 - dy], ["papa", x0 + dx, y0 - dy], ["hijo", x0 - dx, y0 + dy], ["hijo", x0 + dx, y0 + dy]]
  .forEach(([tipo, x, y]) => { /* dibuja el contorno gris */ });

// si la figura cae cerca de su hueco (mamá en mamá), se acomoda justo encima
if (mejor) { el.style.left = mejor.x + "%"; el.style.top = mejor.y + "%"; }
```
```css
/* fotos del museo más chicas para que se vean nítidas */
.fam__fotos figure { width: calc(460 * var(--u)); }
```

* **Aceptado:** los huecos grises de la familia convencional, y que el ejemplo de partida tenga una familia completa y otra con solo una mamá, para que se vea el vacío.
* **Aceptado:** figuras redibujadas como mis ejemplos, con línea negra más gruesa y los patrones más grandes (3 o 4 repeticiones por figura).
* **Aceptado:** las fotos del museo más chicas y con un filtro de nitidez (unsharp mask).

## Consulta IA: figuras fijas y patrones sin pixel

**Prompt usado:**
> se ve súper mal la verdad el pixel, puedes dejarlo así como te mandé de nuevo los patrones y poner la primera opción como fijas ya que ese es un ejemplo

**Código después:**
```js
// las mamás (y los papás rosados) que hice en Figma van tal cual como imagen;
// el resto se dibuja en SVG con el patrón
const ARTE = { mama: [1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18], papa: [5, 6] };
const figuraArte = (tipo, patron) =>
  (ARTE[tipo] || []).includes(patron) ? imagen(`img/figuras/${tipo}-${patron}.png`) : figuraSVG(tipo, patron);
```
```html
<!-- cada patrón recortado justo en su repetición, así no se ven cortes al repetirse -->
<pattern id="pat-2" patternUnits="userSpaceOnUse" width="71.4" height="84">
  <rect width="71.4" height="84" fill="#fff"/>
  <image href="img/patrones/t2.png" width="71.4" height="84" preserveAspectRatio="none"/>
</pattern>
```

* **Aceptado:** las figuras que mandé (17 mamás y 2 papás) se usan tal cual como imagen, en la carpeta `img/figuras`.
* **Aceptado:** los patrones se recortan justo donde se repiten (por eso se veían cortes y pixel) y se agrandan con nitidez; las espirales negras quedaron dibujadas en vector.
* **Aceptado:** las otras figuras con las mismas proporciones que las mías (cabeza más grande, línea más delgada), para que todas se vean iguales.

## Consulta IA: todas mis figuras de Illustrator y un solo ejemplo

**Prompt usado:**
> las figuras mejor las pondré en sof.me portafolio ya que se siguen viendo borrosos, se ve la carpeta dentro de esa como 1x, lo otro es que sólo pon un ejemplo de familia y ya en el tablero

**Código después:**
```js
// todas las figuras son mis imágenes (img/figuras/tipo-patrón.png),
// a la misma escala; solo si falta una se dibuja en SVG
const FALTAN = new Set(["mascota-9"]);
const figuraArte = (tipo, patron) =>
  FALTAN.has(`${tipo}-${patron}`) ? figuraSVG(tipo, patron) : imagenFigura(`img/figuras/${tipo}-${patron}.png`, tipo);
```

* **Aceptado:** las 125 figuras que exporté de Illustrator (7 tipos × 18 patrones) renombradas por tipo y patrón, más los íconos de contorno para elegir la figura.
* **Aceptado:** el tablero parte con una sola familia de ejemplo, el resto queda vacío para jugar.

## Consulta IA: índice del home con imagen fija al centro

**Prompt usado:**
> puedes hacer que al igual que en esta página (matthewvla.ch) cuando se pase el cursor por un título se ponga fijo en el centro de la pantalla con un mismo width todas las imagenes, que no choque con títulos o etc y que haya una mejor resolucion de los títulos de proyectos para que no queden tan al aire, pero que queden con un estilo similar

**Código después:**
```html
<!-- cada proyecto es una fila de índice sobre una línea fina: número, nombre y qué es -->
<a href="ewu.html" data-preview="img/hover-ewu.jpg">
  <span class="hero__num">1.</span><span class="hero__name">ewu ginger</span>
  <span class="hero__dots"></span><span class="hero__meta">branding</span>  <!-- dots = espacio que empuja la palabra a la derecha -->
</a>
```
```css
/* una sola vista previa, fija al centro y del mismo ancho para todas */
.hero__view { position: fixed; left: 50%; top: min(50vh, calc(600 * var(--u))); width: max(150px, calc(280 * var(--u))); }
```

* **Aceptado:** los títulos pasan a ser un índice con lo que es cada proyecto como nota al margen, manteniendo la escalera de antes.
* **Rechazado:** ProggyClean para "branding / sitio web / juego"; quedó en Blink chica, en mayúsculas y muy espaciada, tipo catálogo de galería, para que se vea más pretencioso.
* **Rechazado:** la línea de puntos entre el título y la palabra (se sentía demasiado millennial); la cambié por una línea fina de lado a lado bajo cada proyecto.
* **Aceptado:** la lista queda en la columna izquierda para que el centro esté libre y la imagen no choque con títulos, braille ni "escucha mientras…".
* **Aceptado:** la imagen aparece al centro con el nombre del proyecto entre ⭒ abajo; revisado en 1728, 1440, 1366, 1280 y 1024 px de ancho.

## Consulta IA: familiario mejor contado (fotos, manifiesto y juego web)

**Prompt usado:**
> podrías achicar un poco la imagen de familiario yo creo, hay algo que aun no me convence, aparte el tratamiento de imagen no está muy bueno, puedes hacer como que está sacado de una cámara quiza un poco más profesional? y que se note lo de que el derecho se aborda de lo crítico y quizá quede arriba del juego o que se visibilice tambien que hay un juego web

**Código después:**
```html
<p class="fam__ficha"><span>museo de los DDHH</span><span>juego físico</span><a href="#juego">+ versión web jugable ↓</a></p>
...
<section class="fam__manifiesto">
  <p class="fam__estrella">⭒</p>
  <p class="fam__texto">El derecho se aborda desde lo emocional y crítico. ...</p>
</section>
<section class="fam-juego" id="juego">
  <p class="fam-juego__kicker">versión web ⭒ juégalo aquí</p>
```

* **Aceptado:** el tablero más chico (de 822 a 640) para que respiren las fotos.
* **Aceptado:** las fotos del museo editadas desde los originales: perspectiva del tablero enderezada, balance de blancos neutro (estaban azuladas), luces recuperadas, contraste suave, viñeta y grano fino, como de cámara.
* **Aceptado:** el texto del derecho pasa arriba del juego, tal cual lo escribí, con una ⭒ como separador.
* **Rechazado:** la frase grande con "emocional y crítico" destacado en amarillo; no se veía mío.
* **Aceptado:** una ficha bajo la descripción con un enlace a la versión web, y "versión web ⭒ juégalo aquí" sobre el juego.

## Consulta IA: misma ficha en todos los proyectos y tamaños de imágenes

**Prompt usado:**
> si se va a caracterizar así entonces que en todas las páginas se caracterice de la misma manera como de lo que es (pagina ux, branding) y etc para que se vea muy caracterizable y que se note lo que es, como tambien ver bien los tamaños de imágenes y si calzan bien en la página

**Código después:**
```html
<!-- la misma ficha bajo la descripción de cada proyecto; lo primero es qué es (igual que en el índice del home) -->
<p class="project__ficha"><span class="project__tipo">branding</span><span>logo</span><span>paleta de color</span><span>patrones</span></p>
<p class="project__ficha"><span class="project__tipo">sitio web</span><span>ux / ui</span><span>figma</span><span>html · css · js</span><a href="...">ver sitio ↗</a></p>
<p class="project__ficha"><span class="project__tipo">juego</span><span>museo de los DDHH</span><span>físico + web</span><a href="#juego">jugar la versión web ↓</a></p>
```
```css
/* between ends: las tres pantallas del mismo ancho y con el mismo espacio */
.be__home, .be__lineup, .be__playlist { width: calc(400 * var(--u)); }
```

* **Aceptado:** una ficha igual en las tres páginas, con el tipo de proyecto en negro y lo demás en gris.
* **Aceptado:** revisé todas las imágenes en 4 anchos de pantalla: ninguna se pisa ni se sale. Las pantallas de between ends quedaron del mismo ancho y centradas.

## Consulta IA: la ficha, más simple

**Prompt usado:**
> revisa mi pagina porq se ve tan como el hoyo lo de figma ux y todo eso

**Código después:**
```html
<!-- solo qué es y su enlace, como una línea más del texto -->
<p class="project__ficha"><span class="project__tipo">sitio web</span><a href="...">ver sitio ↗</a></p>
```
```css
/* alineada al borde izquierdo de la descripción, no centrada */
.be .project__ficha { width: calc(480 * var(--u)); margin-left: calc(624 * var(--u)); }
```

* **Rechazado:** la lista de etiquetas (ux / ui · figma · html · css · js, logo · paleta · patrones): repetía lo que ya dice mi texto y se veía como etiquetas de programador.
* **Aceptado:** la ficha queda solo con el tipo de proyecto y su enlace, en negro, alineada con el texto.

## Consulta IA: la página se veía mezclada después de subirla

**Prompt usado:**
> puedes revisarlo de nuevo, no se ve bien

**Código después:**
```html
<!-- el número de versión obliga al navegador a bajar el CSS y JS nuevos cada vez que actualizo -->
<link rel="stylesheet" href="styles.css?v=1124b">
<script src="script.js?v=1124b"></script>
```

* **Aceptado:** GitHub Pages guarda los archivos 10 minutos en el navegador, así que se mezclaba el HTML nuevo con el CSS viejo. Con el número de versión ya no pasa; cada vez que cambie el CSS o el JS hay que cambiar el número en los 5 HTML.

## Consulta IA: pila 3D de portadas en la playlist (propuesta)

**Prompt usado:**
> estaba pensando algo así para el inicio como mini para que no se robe protagonismo y para que esté en la parte de playlist, pero la verdad creo que se sale de mis capacidades o no se si se pueda hacer solo con html, css y js, dame una propuesta para ver como queda quiza

**Código después:**
```css
/* cada carta se corre a la derecha, hacia arriba y hacia el fondo según su lugar (--p) */
.pila { perspective: 900px; }
.pila__carta {
  transform: translate3d(calc(var(--p) * var(--paso-x)), calc(var(--p) * var(--paso-y)), calc(var(--p) * var(--paso-z))) rotateY(-32deg);
  opacity: calc(.86 - var(--p) * .06);
}
```
```js
// cada 2,2 s la carta de adelante se va al fondo; con el cursor encima se pausa y la pila se abre
setInterval(() => { /* mover orden[0] al final y volver a ubicar */ }, 2200);
```

* **Aceptado:** las portadas son de mi playlist "25's/portafolio", con los artistas más pretenciosos (Björk, Cocteau Twins, ROSALÍA, Caroline Polachek, Crystal Castles, Imogen Heap, Javiera Mena, Santigold, Alex Anwandter).
* **Aceptado (a prueba):** una pila mini de portadas en 3D bajo "escucha mientras ves el portafolio <3", hecha solo con CSS 3D y JS, que lleva a la playlist.

## Consulta IA: crisis existencial, la intervención pública en capas

**Prompt usado:**
> Quiero agregar a mi portafolio una intervención pública que hice con muchas capas. El concepto era: crisis existencial. [...] quiero que así mismo sea interactivo en la página y una referencia puede ser como una superposición que sea como ir agregando: https://janisepulveda.cl/contacto.html las estampillas podrían ser el qué hacer prepicado, que se vea mixed media y mostrar las capas [...] Sólo quiero que se note que me gusta la espacialidad y que siguen estando las artes visuales muy presentes

**Código después:**
```html
<!-- la pieza real, capa por capa: se despega tocando la de arriba -->
<div class="cx-pila" role="button" tabindex="0">
  <figure class="cx-capa"><img src="img/crisis/capa-1.jpg" alt="Capa 1: papel vegetal prepicado"></figure>
  ...
</div>
```
```css
/* despegada: se dobla hacia arriba y se va, como el papel en la calle */
.cx-capa.is-despegada { transform: rotateX(-118deg) translateY(-30px); opacity: 0; }
```
```js
// cada ¿lo ves? se arranca del prepicado y queda suelto donde lo sueltes, como una estampilla
tirasCx.addEventListener("pointerdown", (e) => { /* crea la estampa y la arrastra */ });
```

* **Aceptado:** página nueva `crisis.html` con las 4 capas reales (papel vegetal, tinta y spray, envenenado, decollage) que se despegan una por una, con mis fotos originales del día.
* **Aceptado:** el prepicado ¿lo ves? en papel vegetal digital: cada tira se arranca y se deja en cualquier parte de la página, como las estampillas de la referencia.
* **Aceptado:** mi texto oficial, la calle (dos videos en loop y fotos de la puerta) y el proceso (archivo digital, la capa negra de frente y los referentes).
* **Aceptado:** el proyecto entra como 4.º en el índice del home ("intervención") y la foto del collage en sobre mí lleva a la página.

## Consulta IA: crisis existencial, corregida con mis palabras

**Prompt usado:**
> quiero que en crisis existencial se logre ver que dice intervención publica en el inicio, también quiero que no sea algo inventado. no quiero que diga eso de alfredo jaar porque es muy cuenteado y eso nos dijo la profe [...] son dos capas de papel vegetal, despues está lo de tinta y spray pero es sólo spray [...] lo de abajo también es tinta, lo que digo que es como "envenenado"

**Código después:**
```html
<p class="cx-kicker">intervención pública</p>
<h1 class="project__title">CRISIS EXISTENCIAL</h1>
<p class="project__desc">Provocar una crisis existencial.</p>
<p class="cx-conceptos"><span class="cx-conceptos__label">conceptos</span><span>vacío</span><span>cuestionamiento</span><span>incertidumbre</span></p>
```

* **Aceptado:** "intervención pública" arriba del título y los tres conceptos marcados como conceptos.
* **Aceptado:** las capas como eran de verdad: 2 papeles vegetales, spray, tinta (visualmente como algo podrido) y decollage.
* **Aceptado:** el relato del prepicado: la idea era que las personas fueran quitando los ¿lo ves? para interactuar.
* **Rechazado:** la descripción inventada, la frase de Alfredo Jaar, el texto "a veces me pongo detrás de personas...", "hecho en primer año", "la gente pasa", "pegándola" (se estaba quitando el prepicado) y la canción de Cerati.

## Consulta IA: crisis existencial, capas y textos corregidos

**Prompt usado:**
> lo otro que te equivocaste de nuevo ya que las primeras dos están bien pero después donde dice spray, pusiste primero la tinta negra y primero es el spray este, tambien en el texto pusiste que era tinta y es todo spray [...] arriba donde dice provocar una crisis existencial mejor borrarlo y reemplazarlo por: en la vía publica

* **Aceptado:** "en la vía pública" como bajada del título, "conceptos" en gris y los tres conceptos en negro sin subrayado.
* **Aceptado:** las capas 3 y 4 son spray (colores vibrantes y negro), todo el texto de las capas en minúsculas, y "parte del proceso" al final.
* **Aceptado:** las fotos de las capas llevan número de versión (`capa-3.jpg?v=1214b`), porque al cambiarles el nombre el navegador seguía mostrando las antiguas.
* **Rechazado:** "quitando el prepicado ¿lo ves?" bajo el video.
* **Aceptado:** sumar mi frase del PDF bajo los conceptos: "Una crisis existencial que viene desde qué somos, el cuestionamiento de la vida y la incertidumbre que existe detrás, sin tener noción de lo que sigue o la disociación del presente."

## Consulta IA: mi rol en cada proyecto

**Prompt usado:**
> mi rol en ewu ginger fue la creación de los elementos gráficos y corrección del logotipo, de su tipografía. en familiario mi rol fue la idea psicológica detras y las referencias al estilo memphis de punto de partida [...] en between ends fueron las decisiones estéticas como punto de partida (tipografías, diagramación, que fuera un festival también)

**Código después:**
```html
<p class="project__rol"><span class="project__rol-label">mi rol</span>creación de los elementos gráficos y corrección del logotipo y su tipografía.</p>
```

* **Aceptado:** una línea "mi rol" bajo la descripción de cada proyecto, con la etiqueta en gris y mis palabras en negro, alineada con el texto. En crisis existencial dice "proyecto propio".

## Consulta IA: cosas que me inspiran

**Prompt usado:**
> creo que el título de esta sección podrian ser cosas que me inspiran btw. flat white, mi orden de siempre / peces del moma / tiffany que encontré en conce / boleto escolar de las micros de conce / hago journal.

**Código después:**
```html
<figure class="insp-obj insp-obj--6" data-n="6"><img src="img/inspira/boleto-escolar.jpg" alt="Boleto escolar amarillo sobre un chauchero bordado"><span class="insp-obj__n">06.</span></figure>
```
```js
// los 8 cuadraditos de Illustrator alrededor de cada objeto, y cada objeto se puede arrastrar por la mesa
const PUNTOS = [[0,0],[50,0],[100,0],[100,50],[100,100],[50,100],[0,100],[0,50]];
```

* **Aceptado:** en sobre mí, una sección "cosas que me inspiran" con mis objetos (portaencendedor, metrocard, flat white, peces del moma, tiffany, boleto escolar, journal), cada uno con su caja de selección y número, que se pueden arrastrar.
* **Aceptado:** la lista numerada con mis palabras; al pasar por un objeto se marca su línea y al revés.
* **Rechazado:** el mapa del vuelo, el dibujo de mi amiga, la bio en boleta, las frases chilenas y lo plateado.

## Consulta IA: ventana ¿hablemos? con la espada

**Prompt usado:**
> igual me gusta este tipo de estética [...] quizá como esto de windows y que sea muy así pero integrado a mi portafolio y verme muy vendible / Sí, ármalo

**Código después:**
```html
<div class="hablemos" role="dialog" aria-labelledby="hablemos-t" hidden>
  <div class="hablemos__barra"><span>sof.me.exe</span><button class="hablemos__x">✕</button></div>
  <pre class="hablemos__espada">⠀⠀⠀⢠⡄⠀⠀⠀ ...</pre>  <!-- mi espada del cursor pasada a braille -->
  <p class="hablemos__t">¿hablemos?</p> <a href="mailto:...">correo</a>
  <a class="hablemos__btn" href="mailto:...">sí</a> <button class="hablemos__btn hablemos__no">no</button>
</div>
```

* **Aceptado:** una ventana tipo programa ("sof.me.exe") que aparece en el home a los 4,5 segundos, una vez por visita, con mi espada en braille, "¿hablemos?" en mieszkanie9 y solo mi correo.
* **Aceptado:** "sí" abre el correo; "no" o ✕ la cierran con un tajo de la espada y destellos ⭒; se puede mover tomándola de la barra.
* **Rechazado:** CV descargable, número de teléfono (por confidencialidad) y lo plateado.

## Consulta IA: ¿hablemos? con neón plateado, sin mostrar mi correo

**Prompt usado:**
> no me gustó cómo quedo el pop up, creo que me gustaría ponerle un neon plateado muy como silver vibes y newyork, que sea medio shitposting [...] que se vea medio difuso el fondo / que no se vea visible mi correo!! solo que redirija con un hola 🙂 para mi correo udp

**Código después:**
```css
/* el home queda desenfocado detrás y la ventana tiene neón plateado que respira */
.hablemos { position: fixed; inset: 0; backdrop-filter: blur(7px) saturate(1.15); }
.hablemos__ventana { box-shadow: 0 0 0 1px #a7aeb8, 0 0 6px 2px #fff, 0 0 20px 6px rgba(210,218,230,.9), 0 0 55px 14px rgba(170,182,200,.55); }
```
```html
<a class="hablemos__btn" href="mailto:...?subject=hola%20%F0%9F%99%82">sí</a>
```

* **Aceptado:** fondo desenfocado, ventana con neón plateado, barra y botones cromados, "¿hablemos?" borroso con aberración de color, destellos ✦ y un sticker negro "say something." sacado de mi metrocard.
* **Aceptado:** mi correo ya no se ve en ninguna parte; "sí", "contacto" y "hablemos :)" abren el correo con el asunto "hola 🙂".
* **Aceptado:** el boleto escolar editado por mí, recortado como objeto; "02 metrocard" sin texto y "07 mi tatuaje y hago journal".

## Consulta IA: ¿hablemos? como un detalle

**Prompt usado:**
> creo que te fuiste a la verga con el pop up la verdad, mejor que sea un detallito, que no se borre toda la página cuando se abra esto y que no sea tan deslumbrante el ¿hablemos? y el say something nunca te dije que lo pusieras [...] importante que ocupes la blinkmacsystem de tipografía, creo que quiero algo más simplista, pero una espada que clave y que se vea así como un elemento más 3d

**Código después:**
```css
/* la espada del cursor cae y queda clavada: la punta se esconde detrás del borde de la ventana */
.hablemos__espada { position: absolute; bottom: calc(100% - 38px); filter: contrast(1.15) drop-shadow(4px 8px 6px rgba(0,0,0,.3)); }
```

* **Aceptado:** una ventanita chica en BlinkMacSystemFont, sin desenfocar la página, con "¿hablemos?", sí y no.
* **Aceptado:** la espada 3D del cursor (espada.png) que cae y se clava en el borde, y la ventana se sacude un poco con el golpe.
* **Rechazado:** el fondo desenfocado, el neón plateado, los destellos, el "¿hablemos?" con aberración de color y el sticker "say something." (no lo pedí).

## Consulta IA: mi rol, corregido

**Prompt usado:**
> en ewu ginger mejor poner creación de los elementos gráficos, parte del logotipo y también de mockups. en between ends también mandé de cómo poner la playlist

* **Aceptado:** ewu ginger: "creación de los elementos gráficos, parte del logotipo y también de mockups." Between ends suma "También cómo poner la playlist."
* **Aceptado:** en ¿hablemos? solo queda el botón "sí" (se cierra con ✕ o Esc).
* **Aceptado:** mi ⭒ al lado de "¿hablemos?", titilando suave.
* **Aceptado:** el correo se abre con el asunto "hola ⭒" (mi estrella) en vez de "hola 🙂".
* **Aceptado:** el boleto escolar recortado de mi foto sobre el celular (la más nítida) y un poco borroso, como las referencias.

## Consulta IA: sobre mí ordenado

**Prompt usado:**
> no sé si está bien que ponga dos imagenes a los extremos de cada uno y las imagenes de abajo son cosas que me inspiran? esta medio raro / Sí, ordénalo

* **Aceptado:** arriba solo mi texto; la Galería Alessandri pasa a "cosas que me inspiran" como 08 ("lugar donde crecí en concepción").
* **Aceptado:** el collage de crisis existencial sale de sobre mí, porque ya tiene su propia página en el índice.
* **Aceptado:** ¿hablemos? aparece al segundo (antes 4,5 s) y se enciende titilando con un saltito; la espada cae y se clava justo después.

## Consulta IA: la pila con la música que escucho

**Prompt usado:**
> clairo, fiona apple, bjork, cocteau twins, alex anwandter escucho, pero que sean cool las portadas necesito

* **Aceptado:** la pila 3D de la playlist ahora tiene solo artistas que escucho, con sus portadas más icónicas: Fetch the Bolt Cutters y When the Pawn (Fiona Apple), Homogenic y Vespertine (Björk), Heaven or Las Vegas y Treasure (Cocteau Twins), Charm y Sling (Clairo) y Amiga (Alex Anwandter).

## Consulta IA: crisis existencial, de qué ramo es

**Prompt usado:**
> lo otro que intervencion publica no fue propio, osea si lo hice yo pero fue del ramo de edicion y diseño textual

* **Aceptado:** en "mi rol" de crisis existencial, "proyecto propio." pasa a "proyecto individual del ramo Edición y Diseño Textual.", porque lo hice sola, pero como trabajo de la u.

## Consulta IA: familiario, mi rol desde el diseño

**Prompt usado:**
> mi rol: no sé si poner eso de la idea psicológica detrás ya que no suena tan desde el diseño [...] que le di el alma al proyecto en el sentido de cómo lo estabamos haciendo, para quién y así, lo otro no sé si poner eso de estilo memphis pero solo poner referencias de estilos del diseño

* **Aceptado:** "la idea psicológica detrás y las referencias al estilo memphis" pasa a "la conceptualización del proyecto, pensando en para quién lo hacíamos, y las referencias de estilos de diseño como punto de partida." El resto de mi rol queda igual.
