<div align="center">

<img src="media/img/sello-2.png" alt="Sello de la invitación" width="150" />

# ✦ Nuestra Boda ✦

### Una alianza entre la Fuerza y la Magia

**Maitane & Javier · 3 de abril de 2027 · Finca La Plata, Cubas de la Sagra (Madrid)**

[![Ver la web](https://img.shields.io/badge/ver%20la%20web-en%20vivo-a68a64?style=for-the-badge)](https://maitaneabad.github.io/nuestra-boda/)
![HTML5](https://img.shields.io/badge/HTML5-5c4938?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-5c4938?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-5c4938?style=for-the-badge&logo=javascript&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-5c4938?style=for-the-badge&logo=github&logoColor=white)

</div>

---

## 🪄 ¿Qué es esto?

La invitación web de nuestra boda: una sola página, sin frameworks ni dependencias, con mucho
HTML, CSS y JavaScript a pelo y una estética de papel y sello de cera que mezcla **Harry Potter** y
**Star Wars** a partes iguales.

Los invitados abren la invitación rompiendo el sello, ven la cuenta atrás, descubren el programa del día,
el código de vestimenta, cómo llegar y confirman su asistencia desde un formulario conectado a una hoja de
cálculo de Google.

## ✨ Qué incluye

| Sección | Qué hay |
| --- | --- |
| **Portada** | Invitación en 3D con el sello de cera: puertas que se abren con zoom hacia la web, estrellas que titilan y destellos en el sello. |
| **Cuenta atrás** | Días, horas, minutos y segundos hasta el comienzo de la boda. |
| **El Gran Día** | Mapa clicable con el estilo de la web (enlaza a Google Maps) y el programa completo en tarjetas, cada una con una frase friki aleatoria. |
| **Transporte** | Astrocazas (no mayores que un Ala-Y), escobas homologadas y aparcamiento en la finca. |
| **Código de vestimenta** | Ni blanco ni negro, que para eso ya están los soldados imperiales y el Lado Oscuro. |
| **Pequeños Padawans** | Castillos hinchables y monitores durante el cóctel y la cena. |
| **Confirmación** | Formulario con alergias, menú, canción y acompañantes. Envía los datos a Google Sheets. |
| **Contacto** | Teléfono y correo de los novios, con enlaces directos para llamar o escribir. |

### 🎨 Detalles de diseño

- Estética de **papel marfil, tinta sepia y detalles dorados** con tipografías Cinzel y Cinzel Decorative.
- **Efectos mágicos** en las tarjetas: destello dorado, estrella giratoria, chispas que siguen al ratón y aparición escalonada al hacer scroll.
- **Parallax muy sutil** con el scroll en el fondo y con el ratón en la tarjeta de los nombres.
- Frases aleatorias de Harry Potter y Star Wars en cada tarjeta (5 por tarjeta, cambian en cada visita).
- Totalmente **responsive**: una columna en móvil, dos en tablet y escritorio.
- Respeta `prefers-reduced-motion`: sin animaciones para quien no las quiera.
- Etiquetas **Open Graph** para que el enlace se vea con el sello al compartirlo por WhatsApp.

<details>
<summary><b>🤫 Easter eggs (¡spoilers!)</b></summary>

<br />

Para los invitados curiosos, la web esconde algunas sorpresas:

- **Una snitch dorada** vuela por la pantalla (solo en ordenador) y da pistas. Se puede coger y arrastrar.
- **Un DOOM jugable** hecho íntegramente con CSS, que se abre con `Alt + D`, escribiendo `doom` o con cinco clics rápidos en un mismo punto. También hay un botón escondido en el pie de página.
- **Un aviso de padawan** si alguien intenta rechazar la invitación.
- **Polvo estelar** que sigue al ratón (se activa y desactiva con `Alt + P`).

</details>

## 🚀 Ejecutarla en local

No hace falta compilar nada. Basta con servir la carpeta con cualquier servidor estático:

```bash
# Con Node
npx http-server . -p 8123

# O con Python
python -m http.server 8123
```

Y abrir <http://localhost:8123>.

> Abrir `index.html` directamente con doble clic también funciona, pero algunos navegadores bloquean
> ciertas cosas desde `file://`. Mejor con servidor.

## 📁 Estructura

```text
nuestra-boda/
├── index.html          # Toda la página
├── css/
│   ├── styles.css      # Estilos principales y efectos mágicos
│   └── doom.css        # Estilos del easter egg y de la snitch
├── js/
│   ├── main.js         # Apertura 3D, cuenta atrás, formulario, frases, efectos
│   └── doom.js         # Easter egg de DOOM y personaje itinerante
├── media/
│   ├── img/            # Sello, esquinas ornamentales, iconos
│   └── audio/          # Sonido del Sinsajo
├── doom/               # cssDOOM (proyecto de terceros, ver créditos)
└── .github/workflows/  # Publicación automática en GitHub Pages
```

## 🛠️ Personalizarla

| Qué | Dónde |
| --- | --- |
| Fecha y hora de la cuenta atrás | `weddingDate` al principio de [`js/main.js`](js/main.js) |
| Horarios, textos y ubicación | Sección `#evento` de [`index.html`](index.html) |
| Frases aleatorias de las tarjetas | Objeto `QUOTES` en [`js/main.js`](js/main.js) |
| Dónde se guardan las confirmaciones | `scriptURL` en [`js/main.js`](js/main.js) (Google Apps Script) |
| Pistas y tiempos de la snitch | Constantes al principio del bloque de la snitch en [`js/doom.js`](js/doom.js) |
| Colores y tipografías | Variables `:root` al principio de [`css/styles.css`](css/styles.css) |
| Vista previa al compartir | Etiquetas `<meta>` del `<head>` de [`index.html`](index.html) |

## 🌐 Despliegue

Cada vez que se hace `push` a `main`, una GitHub Action compila el DOOM y publica la web en **GitHub Pages**
automáticamente ([workflow](.github/workflows/pages.yml)).

Para que funcione, en el repositorio hay que ir a **Settings → Pages → Source** y elegir **GitHub Actions**.

## 🙏 Créditos

- **[cssDOOM](https://cssdoom.wtf)** de [Niels Leenheer](https://nielsleenheer.com), un DOOM renderizado solo con CSS, incluido en la carpeta [`doom/`](doom/) bajo licencia **GPL-2.0**.
- Tipografías de [Google Fonts](https://fonts.google.com): Cinzel, Cinzel Decorative, Cormorant Garamond y Lora.
- Mapa incrustado de [Google Maps](https://maps.google.com).
- Harry Potter y Star Wars son marcas y obras de sus respectivos propietarios. Esta web es un homenaje personal sin ánimo de lucro.

---

<div align="center">

*Hecho con cariño (y algo de magia) por Maitane y Javier.*

**Que la Fuerza os acompañe… ¡y que no os falte la magia!** ✦

</div>
