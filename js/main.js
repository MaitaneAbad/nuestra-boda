// =========================================
// 0. APERTURA 3D LENTA CON ZOOM HACIA LA WEB
// =========================================
(function () {
    const btn = document.getElementById('openGatefoldBtn');
    const scene = document.getElementById('gatefoldScene');
    const overlay = document.getElementById('gatefoldOverlay');

    if (!btn || !scene || !overlay) return;

    let isOpening = false;

    btn.addEventListener('click', function () {
        if (isOpening) return;
        isOpening = true;
        btn.disabled = true;

        // 1. Abren las puertas laterales en 3D (6.5s en CSS)
        scene.classList.add('doors-open');

        // 2. Entra la tarjeta interior con zoom progresivo
        setTimeout(() => {
            scene.classList.add('zoom-in');
        }, 740);

        // 3. Empieza el fundido hacia la web (1.8s en CSS)
        setTimeout(() => {
            overlay.classList.add('is-done');
            document.body.classList.remove('gatefold-locked');
        }, 3600);

        // 4. Ocultamos el overlay del todo
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 8600);
    });
})();

// =========================================
// 1. CUENTA ATRÁS
// =========================================
const weddingDate = new Date('2027-04-03T18:30:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = weddingDate - now;
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;

    if (diff <= 0) {
        countdownEl.innerHTML = "<p class='date-banner'>¡Hoy es el Gran Día!</p>";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(d).padStart(2, '0');
    document.getElementById('hours').textContent = String(h).padStart(2, '0');
    document.getElementById('minutes').textContent = String(m).padStart(2, '0');
    document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

// =========================================
// 2. BUSCADOR DE MESAS
// =========================================
const tablesData = [
    { table: 'Capitolio', saga: 'Los Juegos del Hambre', guests: ['Javier', 'Mai'] },
    {
        table: 'Elfos Domésticos',
        saga: 'Harry Potter',
        guests: ['Aitana', 'Lara', 'Alejandro', 'Leire', 'Arya', 'Natalia', 'Dani', 'Pablo', 'Elea', 'Sandra', 'Emma', 'Sara'],
    },
    {
        table: 'Alianza Rebelde',
        saga: 'Star Wars',
        guests: ['Aitana', 'Mª Jesús', 'Antonio', 'Yaya', 'Ares', 'Yayo', 'El Pájaro', 'Juan Ignacio', 'Leyre'],
    },
    {
        table: 'La Orden del Fénix',
        saga: 'Harry Potter',
        guests: ['Adriana', 'Cris', 'Guille', 'Helena', 'Isa', 'Luis', 'Mari', 'Raúl', 'Virgilio'],
    },
    {
        table: 'Imperio Galáctico',
        saga: 'Star Wars',
        guests: ['Encar', 'Félix', 'Maite', 'Ana Tere', 'Nines', 'Manolín', 'Jose', 'El Mafias', 'Lolo', 'Tere', 'Uwe', 'Susana'],
    },
    {
        table: 'Hyrule',
        saga: 'The Legend of Zelda',
        guests: [
            'Andreita',
            'Nines',
            'Lorena',
            'Uwe',
            'Lucas',
            'Rubén',
            'Ainara',
            'Iker',
            'Itziar',
            'Ariadna',
            'Jose Manuel',
            'Javi',
            'Sandra',
            'Nacho',
            'Novia Javi',
            'Novio Itziar',
        ],
    },
    {
        table: 'The Big Bang Theory',
        saga: 'The Big Bang Theory',
        guests: ['Almu', 'Carlos', 'Bebé de Almu y Carlos', 'Elea', 'Irene', 'Liu', 'Patri', 'Nuri', 'Javi', 'Ewa', 'Marcos'],
    },
    {
        table: 'The Matrix',
        saga: 'Matrix',
        guests: ['Ana', 'Antonio', 'Carlos', 'Cris', 'Jorge', 'Luis', 'Marcos', 'Novia Yisus', 'Olga', 'Yisus'],
    },
    {
        table: 'Battlestar Galáctica',
        saga: 'BSG 75',
        guests: [
            'Carlos',
            'David',
            'Iván',
            'Marta',
            'Verónica',
            'Javi Joven',
            'Laura',
            'Álvaro',
            'Javi Viejo',
            'Miguel',
            'Carlos Ródenas',
            'Novia Carlos',
        ],
    },
    {
        table: 'Dune',
        saga: 'Arrakis',
        guests: ['Cris', 'Rubén', 'Óscar', 'Nacho', 'Cheli', 'Felixín', 'Nachete', 'Gema', 'Belén', 'Miriam', 'Jose', 'Maite'],
    },
    { table: 'Gondor', saga: 'El Señor de los Anillos', guests: ['Invitados de Gondor'] },
    { table: 'Los Mercenarios', saga: 'Expendables', guests: ['Pita', 'Novia Pita', 'Nacho', 'Ainhoa', 'Fátima', 'Jose'] },
];

const searchInput = document.getElementById('guestSearch');
const resultsContainer = document.getElementById('searchResults');

function normalizeText(str) {
    return str
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .trim();
}

if (searchInput && resultsContainer) {
    searchInput.addEventListener('input', (e) => {
        const query = normalizeText(e.target.value);
        if (query.length < 2) {
            resultsContainer.innerHTML = '<p class="empty-msg">Empieza a escribir tu nombre para revelar tu mesa...</p>';
            return;
        }

        const matches = [];
        tablesData.forEach((item) => {
            item.guests.forEach((guest) => {
                if (normalizeText(guest).includes(query)) {
                    matches.push({ guest, table: item.table, saga: item.saga });
                }
            });
        });

        if (matches.length === 0) {
            resultsContainer.innerHTML =
                '<p class="empty-msg">No hemos encontrado ese nombre. Prueba con otro apodo o nombre de pila.</p>';
            return;
        }

        resultsContainer.innerHTML = matches
            .map(
                (m) => `
                    <div class="result-card">
                        <p class="result-guest">${m.guest}</p>
                        <p class="result-table">Mesa: ${m.table}</p>
                        <p class="result-saga">Universo: ${m.saga}</p>
                    </div>
                `,
            )
            .join('');
    });
}

// =========================================
// 3. ACOMPAÑANTES, CAMPO "OTRA" Y RSVP
// =========================================
const companionRadios = document.querySelectorAll('input[name="hasCompanion"]');
const companionSection = document.getElementById('companionSection');
const companionCount = document.getElementById('companionCount');
const companionList = document.getElementById('companionList');

// Mostrar/ocultar la sección de acompañantes
companionRadios.forEach((radio) => {
    radio.addEventListener('change', function () {
        const hasCompanion = this.value === 'Sí';
        if (companionSection) companionSection.style.display = hasCompanion ? 'block' : 'none';
        if (companionCount) {
            companionCount.required = hasCompanion;
            if (!hasCompanion) {
                companionCount.value = '';
                if (companionList) companionList.innerHTML = '';
            }
        }
    });
});

// Campo de texto libre (con fundido) cuando eligen "Otra" en intolerancias
function setupOtherField(selectId, inputId) {
    const select = document.getElementById(selectId);
    const input = document.getElementById(inputId);
    const wrap = input?.closest('.other-field');
    if (!select || !input || !wrap) return;

    select.addEventListener('change', () => {
        const isOther = select.value === 'Otra';
        wrap.classList.toggle('is-open', isOther);
        // obligatorio solo para el invitado, y solo si asiste
        input.required = isOther && selectId === 'allergies' && menuRequired();
        if (isOther) input.focus({ preventScroll: true });
        else input.value = '';
    });
}

setupOtherField('allergies', 'allergiesOther');

// Devuelve la intolerancia elegida, o "Otra: texto" si escribieron algo
function resolveAllergy(selectId, inputId) {
    const value = document.getElementById(selectId).value || 'Ninguna';
    if (value !== 'Otra') return value;
    const text = document.getElementById(inputId).value.trim();
    return text ? `Otra: ${text}` : 'Otra';
}

// El menú solo es obligatorio si asisten
function menuRequired() {
    return document.querySelector('input[name="attendance"]:checked')?.value === 'Sí';
}

function updateMenuRequired() {
    const attending = menuRequired();
    // "¿Vienes con acompañante?" solo es obligatorio si asisten
    companionRadios.forEach((r) => (r.required = attending));

    // Las intolerancias del invitado solo son obligatorias si asisten
    const allergySelect = document.getElementById('allergies');
    if (allergySelect) {
        allergySelect.required = attending;
        const allergyOther = document.getElementById('allergiesOther');
        if (allergyOther) allergyOther.required = attending && allergySelect.value === 'Otra';
        const mark = document.querySelector('label[for="allergies"] .req-mark');
        if (mark) mark.style.display = attending ? '' : 'none';
        if (!attending) clearFieldError(allergySelect.closest('.form-group'));
    }
    document.querySelectorAll('.menu-group').forEach((g) => {
        // El menú de un acompañante solo aplica si es adulto
        const box = g.closest('.companion-box');
        const isAdult = !box || box.querySelector('input[name^="companionType"]:checked')?.value === 'Adulto';
        // Invitado: solo si asiste. Acompañante: siempre que sea adulto (si viene acompañado, viene)
        const show = box ? isAdult : attending;
        g.style.display = show ? 'block' : 'none';
        g.querySelectorAll('input').forEach((r) => {
            r.required = show;
            if (!show) r.checked = false;
        });
    });
}

document.querySelectorAll('input[name="attendance"]').forEach((r) => r.addEventListener('change', updateMenuRequired));
document.addEventListener('change', (e) => {
    if (e.target.matches('input[name^="companionType"]')) updateMenuRequired();
});

// Cajas de acompañantes según la cantidad elegida
function companionBoxHTML(i) {
    return `
        <div class="companion-box" data-index="${i}">
            <h4 class="companion-title">Acompañante ${i}</h4>

            <div class="form-group">
                <label>Tipo de invitado *</label>
                <div class="radio-inline">
                    <label class="radio-option">
                        <input type="radio" name="companionType${i}" value="Adulto" required />
                        Adulto
                    </label>
                    <label class="radio-option">
                        <input type="radio" name="companionType${i}" value="Niño" required />
                        Niño
                    </label>
                </div>
            </div>

            <div class="form-group">
                <label>Nombre y Apellidos del acompañante *</label>
                <div class="form-row-2">
                    <div><input type="text" id="companionName${i}" required placeholder="Nombre" /></div>
                    <div><input type="text" id="companionLastName${i}" required placeholder="Apellido" /></div>
                </div>
            </div>

            <div class="form-group menu-group" style="display: none">
                <label>Menú *</label>
                <div class="radio-inline">
                    <label class="radio-option">
                        <input type="radio" name="companionMenu${i}" value="Carne" required />
                        Carne
                    </label>
                    <label class="radio-option">
                        <input type="radio" name="companionMenu${i}" value="Pescado" required />
                        Pescado
                    </label>
                </div>
            </div>

            <div class="form-group">
                <label for="companionAllergies${i}">Intolerancias, alergias o dietas especiales del acompañante</label>
                <select id="companionAllergies${i}">
                    <option value="" disabled selected>Seleccione...</option>
                    <option value="Ninguna">Ninguna</option>
                    <option value="Celiaca">Celíaca</option>
                    <option value="Vegetariana">Vegetariana</option>
                    <option value="Vegana">Vegana</option>
                    <option value="Otra">Otra</option>
                </select>
                <div class="other-field">
                    <div>
                        <input type="text" id="companionAllergiesOther${i}" placeholder="Cuéntanos qué necesita..." maxlength="200" />
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderCompanions(total) {
    // Guardamos lo ya escrito para no perderlo al cambiar la cantidad
    const saved = {};
    companionList.querySelectorAll('.companion-box').forEach((box) => {
        const i = box.dataset.index;
        saved[i] = {
            type: box.querySelector(`input[name="companionType${i}"]:checked`)?.value,
            menu: box.querySelector(`input[name="companionMenu${i}"]:checked`)?.value,
            name: document.getElementById(`companionName${i}`).value,
            last: document.getElementById(`companionLastName${i}`).value,
            allergy: document.getElementById(`companionAllergies${i}`).value,
            other: document.getElementById(`companionAllergiesOther${i}`).value,
        };
    });

    companionList.innerHTML = '';
    for (let i = 1; i <= total; i++) {
        companionList.insertAdjacentHTML('beforeend', companionBoxHTML(i));
        setupOtherField(`companionAllergies${i}`, `companionAllergiesOther${i}`);

        const s = saved[i];
        if (s) {
            if (s.type) {
                document.querySelector(`input[name="companionType${i}"][value="${s.type}"]`).checked = true;
            }
            if (s.menu) {
                document.querySelector(`input[name="companionMenu${i}"][value="${s.menu}"]`).checked = true;
            }
            document.getElementById(`companionName${i}`).value = s.name;
            document.getElementById(`companionLastName${i}`).value = s.last;
            const sel = document.getElementById(`companionAllergies${i}`);
            sel.value = s.allergy;
            sel.dispatchEvent(new Event('change'));
            if (s.allergy === 'Otra') document.getElementById(`companionAllergiesOther${i}`).value = s.other;
        }
    }
    updateMenuRequired();
}

if (companionCount && companionList) {
    companionCount.addEventListener('change', () => renderCompanions(parseInt(companionCount.value, 10) || 0));
}

// Resumen de todos los acompañantes en un solo texto
function collectCompanions() {
    if (!companionList) return '';
    return Array.from(companionList.querySelectorAll('.companion-box'))
        .map((box) => {
            const i = box.dataset.index;
            const tipo = box.querySelector(`input[name="companionType${i}"]:checked`)?.value || '';
            const nombre = document.getElementById(`companionName${i}`).value.trim();
            const apellidos = document.getElementById(`companionLastName${i}`).value.trim();
            const menu = box.querySelector(`input[name="companionMenu${i}"]:checked`)?.value;
            const menuTxt = menu ? ` [Menú: ${menu}]` : '';
            const alergias = resolveAllergy(`companionAllergies${i}`, `companionAllergiesOther${i}`);
            return `${tipo}: ${nombre} ${apellidos}${menuTxt} (${alergias})`;
        })
        .join(' | ');
}

// Lista estructurada de acompañantes (una entrada por persona) para la hoja de cálculo
function collectCompanionsList() {
    if (!companionList) return [];
    return Array.from(companionList.querySelectorAll('.companion-box')).map((box) => {
        const i = box.dataset.index;
        return {
            tipo: box.querySelector(`input[name="companionType${i}"]:checked`)?.value || '',
            nombre: document.getElementById(`companionName${i}`).value.trim(),
            apellidos: document.getElementById(`companionLastName${i}`).value.trim(),
            menu: box.querySelector(`input[name="companionMenu${i}"]:checked`)?.value || '',
            alergias: resolveAllergy(`companionAllergies${i}`, `companionAllergiesOther${i}`),
        };
    });
}

// ---- Envío del RSVP (Google Apps Script) ----
const scriptURL = 'https://script.google.com/macros/s/AKfycbwPAlrHeLYuh_Obcp_qzftu_4Sbqx6n39g9cz5z4J_gvFagtZ8FWd7lRy2oDZY7crfb/exec';
const rsvpForm = document.getElementById('rsvpForm');

// ---- Validación propia: mensajes junto a cada campo en vez del aviso del navegador ----
function clearFieldError(group) {
    group.classList.remove('has-error');
    group.querySelector(':scope > .field-error')?.remove();
    group.querySelectorAll('.has-error').forEach((el) => el.classList.remove('has-error'));
}

function showFieldError(group, message) {
    if (group.querySelector(':scope > .field-error')) return;
    group.classList.add('has-error');
    const p = document.createElement('p');
    p.className = 'field-error';
    p.setAttribute('role', 'alert');
    p.textContent = message;
    group.appendChild(p);
}

function validateRsvpForm() {
    rsvpForm.querySelectorAll('.form-group').forEach(clearFieldError);

    const invalid = Array.from(rsvpForm.querySelectorAll('[required]')).filter(
        (el) => el.offsetParent !== null && !el.checkValidity()
    );

    invalid.forEach((el) => {
        const group = el.closest('.form-group');
        if (!group) return;
        el.classList.add('has-error');
        const isRadio = el.type === 'radio';
        showFieldError(group, isRadio ? 'Elige una opción' : el.tagName === 'SELECT' ? 'Selecciona una opción' : 'Rellena este campo');
    });

    if (invalid.length) {
        const first = invalid[0];
        const group = first.closest('.form-group') || first;
        group.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (first.type !== 'radio') first.focus({ preventScroll: true });
    }
    return invalid.length === 0;
}

if (rsvpForm) {
    rsvpForm.noValidate = true;

    // Se registra antes que los demás "submit" para frenarlos si falta algo
    rsvpForm.addEventListener('submit', function (e) {
        const feedback = document.getElementById('rsvpFeedback');
        if (!validateRsvpForm()) {
            e.preventDefault();
            e.stopImmediatePropagation();
            feedback.style.display = 'block';
            feedback.style.color = '#a94442';
            feedback.textContent = 'Te faltan campos por rellenar. Los hemos marcado arriba.';
        } else {
            feedback.textContent = '';
        }
    });

    // Al corregir un campo, desaparece su aviso
    const limpiar = (e) => {
        const group = e.target.closest?.('.form-group');
        if (group) clearFieldError(group);
    };
    rsvpForm.addEventListener('input', limpiar);
    rsvpForm.addEventListener('change', limpiar);

    rsvpForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const submitBtn = document.getElementById('submitBtn');
        const feedback = document.getElementById('rsvpFeedback');
        const attendanceChecked = document.querySelector('input[name="attendance"]:checked');
        const hasCompanionChecked = document.querySelector('input[name="hasCompanion"]:checked');

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando lechuza...';
        feedback.style.display = 'block';
        feedback.style.color = 'var(--ink-sepia)';
        feedback.textContent = 'Transmitiendo datos a la Orden...';

        const formData = {
            nombre: document.getElementById('guestName').value.trim(),
            apellidos: document.getElementById('guestLastName').value.trim(),
            asistencia: attendanceChecked ? attendanceChecked.value : '',
            menu: document.querySelector('input[name="menu"]:checked')?.value || '',
            alergias: resolveAllergy('allergies', 'allergiesOther'),
            cancion: document.getElementById('song').value.trim(),
            conAcompanante: hasCompanionChecked ? hasCompanionChecked.value : 'No',
            numAcompanantes: companionCount ? companionCount.value || '0' : '0',
            acompanantes: collectCompanions(),
            listaAcompanantes: collectCompanionsList(),
        };

        // Se lee la respuesta del script: solo se da por bueno si responde { ok: true }.
        // Si tarda más de 25 s se corta para no dejar al invitado esperando.
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 25000);

        fetch(scriptURL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(formData),
            signal: controller.signal,
        })
            .then((response) => {
                if (!response.ok) throw new Error('HTTP ' + response.status);
                return response.json();
            })
            .then((result) => {
                if (!result || result.ok !== true) {
                    throw new Error((result && result.error) || 'Respuesta no válida del servidor');
                }
                // Salto de línea con un <br> real; el nombre va como texto para que nunca se interprete como HTML
                feedback.textContent = '';
                feedback.append(
                    `¡Muchas gracias, ${formData.nombre}!`,
                    document.createElement('br'),
                    'Tu confirmación se ha registrado con éxito.'
                );
                rsvpForm.reset();
                updateMenuRequired();
                if (companionSection) companionSection.style.display = 'none';
                if (companionList) companionList.innerHTML = '';
                document.getElementById('allergiesOther').closest('.other-field').classList.remove('is-open');

                // Desaparece todo el formulario y solo queda el mensaje de agradecimiento
                Array.from(rsvpForm.children).forEach((child) => {
                    if (child !== feedback) child.style.display = 'none';
                });
                const intro = rsvpForm.closest('section')?.querySelector('.section-intro');
                if (intro) intro.style.display = 'none';
                feedback.style.color = 'var(--ink-sepia)';
                feedback.classList.add('rsvp-success');

                // El guiño de los Juegos del Hambre sale cuando la confirmación se ha guardado de verdad
                document.dispatchEvent(
                    new CustomEvent('rsvp:saved', { detail: { attending: formData.asistencia === 'Sí' } })
                );
            })
            .catch((error) => {
                console.error('Error!', error.message);
                feedback.style.color = '#a94442';
                feedback.textContent =
                    error.name === 'AbortError'
                        ? 'La respuesta tarda demasiado. Comprueba tu conexión e inténtalo de nuevo; tus datos siguen aquí.'
                        : 'No hemos podido guardar tu confirmación. Inténtalo de nuevo en unos minutos; tus datos siguen aquí.';
            })
            .finally(() => {
                clearTimeout(timeoutId);
                submitBtn.disabled = false;
                submitBtn.textContent = 'Enviar Confirmación';
            });
    });
}

// =========================================
// EASTER EGG (2 NIVELES - SOLO MÓVIL): "LA FUERZA NO ME ACOMPAÑA"
// =========================================

function isMobileOrTabletView() {
    const ua = navigator.userAgent || '';
    const platform = navigator.platform || '';
    const maxTouch = navigator.maxTouchPoints || 0;

    // Detecta iPhone, iPod, iPad (incluidos iPadOS modernos con MacIntel + touch) y Android/móviles/tablets
    const isAppleMobileOrTablet =
        /iPhone|iPod|iPad/i.test(ua) ||
        (platform === 'MacIntel' && maxTouch > 1);

    const isAndroidOrMobileUA =
        /Android|webOS|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua);

    const hasCoarsePointer =
        window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    return (isAppleMobileOrTablet || isAndroidOrMobileUA) && (hasCoarsePointer || maxTouch > 0);
}

(function () {
    const modal = document.getElementById('forceEasterEggModal');
    const badgeEl = modal?.querySelector('.easter-badge');
    const titleEl = document.getElementById('easterModalTitle');
    const textEl = modal?.querySelector('.easter-modal-text');
    const confirmDeclineBtn = document.getElementById('confirmDeclineBtn');
    const reconsiderBtn = document.getElementById('reconsiderBtn');

    if (!modal || !confirmDeclineBtn || !reconsiderBtn) return;

    let lastDeclineInput = null;
    let stage = 1; // 1 = primer aviso, 2 = segundo vacile al insistir
    let closeTimer = null;

    const stages = {
        1: {
            badge: 'TRANSMISIÓN INTERCEPTADA',
            title: '¿Seguro, padawan?',
            text: '¿De verdad vas a rechazar la invitación? El lado oscuro del sofá no compensa... ¿estás seguro de que no te vas a pasar aunque sea a brindar?',
            confirmLabel: 'Sí, lo tengo clarísimo',
            reconsiderLabel: 'Vale, me lo pienso mejor'
        },
        2: {
            badge: 'ALERTA DE NIVEL SITH',
            title: '¿En serio? ¿Última palabra?',
            text: 'Ojo, que esto queda registrado en los archivos del Consejo Jedi y en el Pensadero... ¿segurísimo de que no hay ninguna poción multijugos o salto hiperespacial que te salve?',
            confirmLabel: 'Acepto las consecuencias',
            reconsiderLabel: 'De acuerdo, me rindo, voy'
        }
    };

    function getOptionLabelText(el) {
        if (!el) return '';
        return (
            (el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent) ||
            el.closest('label')?.textContent ||
            ''
        )
            .trim()
            .toLowerCase();
    }

    function isDeclineOption(el) {
        if (!el) return false;
        const val = (el.value || '').toLowerCase();
        const labelText = getOptionLabelText(el);

        return (
            val.includes('fuerza') ||
            val.includes('lamentablemente') ||
            val.includes('no_asiste') ||
            val.includes('declinar') ||
            val === 'no' ||
            labelText.includes('fuerza no me acompaña') ||
            labelText.includes('lamentablemente') ||
            labelText.startsWith('no')
        );
    }

    function findYesOption(declineEl) {
        const container = declineEl?.closest('form, .rsvp-card, section') || document;
        const radios = Array.from(container.querySelectorAll('input[type="radio"]'));

        const group = declineEl?.name
            ? radios.filter((r) => r.name === declineEl.name)
            : radios;

        return (
            group.find((r) => r !== declineEl && !isDeclineOption(r)) || null
        );
    }

    function selectRadioOption(radioEl) {
        if (!radioEl) return;
        radioEl.checked = true;
        radioEl.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function applyStage(currentStage) {
        const data = stages[currentStage] || stages[1];
        if (badgeEl) badgeEl.textContent = data.badge;
        if (titleEl) titleEl.textContent = data.title;
        if (textEl) textEl.textContent = data.text;
        confirmDeclineBtn.textContent = data.confirmLabel;
        reconsiderBtn.textContent = data.reconsiderLabel;
    }

    function openModal(triggerInput) {
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }

        lastDeclineInput = triggerInput || null;
        stage = 1;
        applyStage(stage);
        modal.hidden = false;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                modal.classList.add('is-open');
            });
        });
    }

    function closeModal() {
        modal.classList.remove('is-open');

        if (closeTimer) {
            clearTimeout(closeTimer);
        }

        closeTimer = setTimeout(() => {
            modal.hidden = true;
            stage = 1;
            closeTimer = null;
        }, 280);
    }

    document.addEventListener('change', function (e) {
        // Funciona en móvil, tablet y ordenador; solo para la pregunta de asistencia
        const target = e.target;
        if (!target || !target.matches('input[type="radio"][name="attendance"]')) return;

        if (isDeclineOption(target)) {
            openModal(target);
        }
    });

    confirmDeclineBtn.addEventListener('click', function () {
        if (stage === 1) {
            stage = 2;
            applyStage(2);
            if (lastDeclineInput && lastDeclineInput.type === 'radio') {
                lastDeclineInput.checked = true;
            }
        } else {
            if (lastDeclineInput && lastDeclineInput.type === 'radio') {
                lastDeclineInput.checked = true;
            }
            closeModal();
        }
    });

    reconsiderBtn.addEventListener('click', function () {
        const yesInput = findYesOption(lastDeclineInput);
        if (yesInput) {
            selectRadioOption(yesInput);
        } else if (lastDeclineInput && lastDeclineInput.type === 'radio') {
            lastDeclineInput.checked = false;
            lastDeclineInput.dispatchEvent(new Event('change', { bubbles: true }));
        }
        closeModal();
    });

    modal.addEventListener('click', function (e) {
        if (e.target.dataset.closeModal === 'true') {
            closeModal();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
})();

// =========================================
// EASTER EGGS DE ESCRITORIO Y CONFIRMACIÓN RSVP
// =========================================
(function () {
    const isDesktop = () =>
        window.matchMedia('(pointer: fine)').matches && window.innerWidth > 768;

    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // -----------------------------------------
    // A. RASTRO SUTIL DE POLVO ESTELAR + INTERRUPTOR (SOLO PC)
    // -----------------------------------------
    let stardustEnabled = true;
    let lastSparkTime = 0;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'stardustToggleBtn';
    toggleBtn.className = 'stardust-toggle-btn';
    toggleBtn.setAttribute('aria-pressed', 'true');
    toggleBtn.title = 'Activar o desactivar polvo estelar (Alt + P)';
    toggleBtn.innerHTML = `
        <span class="stardust-toggle-icon" aria-hidden="true">✦</span>
        <span class="stardust-toggle-label">Polvo estelar: ON</span>
    `;

    function syncStardustToggleUI() {
        const label = toggleBtn.querySelector('.stardust-toggle-label');
        toggleBtn.setAttribute('aria-pressed', String(stardustEnabled));
        if (label) {
            label.textContent = stardustEnabled ? 'Polvo estelar: ON' : 'Polvo estelar: OFF';
        }
    }

    function setStardustState(nextState) {
        stardustEnabled = Boolean(nextState);
        syncStardustToggleUI();
    }

    toggleBtn.addEventListener('click', () => {
        setStardustState(!stardustEnabled);
    });

    document.body.appendChild(toggleBtn);

    // Atajo Alt + P sincronizado con el interruptor
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key.toLowerCase() === 'p') {
            e.preventDefault();
            setStardustState(!stardustEnabled);
        }
    });

    document.addEventListener('mousemove', (e) => {
        if (!stardustEnabled || !isDesktop() || prefersReducedMotion()) return;
        if (e.target && e.target.closest('#stardustToggleBtn')) return;

        const now = performance.now();
        if (now - lastSparkTime < 42) return;
        lastSparkTime = now;

        const spark = document.createElement('span');
        spark.className = 'stardust-particle';

        const size = (Math.random() * 3.5 + 2.5).toFixed(1);
        const driftX = (Math.random() * 18 - 9).toFixed(1);
        const driftY = (Math.random() * 14 + 6).toFixed(1);

        spark.style.width = `${size}px`;
        spark.style.height = `${size}px`;
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.setProperty('--drift-x', `${driftX}px`);
        spark.style.setProperty('--drift-y', `${driftY}px`);

        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 860);
    }, { passive: true });

    // -----------------------------------------
    // C. GUIÑO "JUEGOS DEL HAMBRE": AUDIO + GIF DEL SINSAJO
    // -----------------------------------------
    const MOCKINGJAY_AUDIO_URL = 'media/audio/sinsajo.mp3'; // Verifica que exista en esta ruta
    const MOCKINGJAY_GIF_URL = 'media/img/sinsajo.gif';

    let mockingjayAudio = null;

    function playSynthesizedMockingjayWhistle() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;

            const ctx = new AudioCtx();
            if (ctx.state === 'suspended') {
                ctx.resume();
            }

            const now = ctx.currentTime;
            const notes = [
                { freq: 392.00, start: 0.0, duration: 0.36 },
                { freq: 466.16, start: 0.42, duration: 0.36 },
                { freq: 440.00, start: 0.84, duration: 0.38 },
                { freq: 293.66, start: 1.30, duration: 0.85 }
            ];

            notes.forEach((n) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(n.freq, now + n.start);

                gain.gain.setValueAtTime(0.001, now + n.start);
                gain.gain.exponentialRampToValueAtTime(0.18, now + n.start + 0.06);
                gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.duration);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now + n.start);
                osc.stop(now + n.start + n.duration + 0.05);
            });
        } catch (err) {
            console.warn('No se pudo reproducir el silbido sintetizado:', err);
        }
    }

    function playMockingjayWhistle() {
        try {
            if (!mockingjayAudio) {
                mockingjayAudio = new Audio(MOCKINGJAY_AUDIO_URL);
                mockingjayAudio.volume = 0.85;
                mockingjayAudio.preload = 'auto';
            }

            mockingjayAudio.currentTime = 0;
            const playPromise = mockingjayAudio.play();

            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch((err) => {
                    console.warn('Fallo al reproducir MP3, usando respaldo sintetizado:', err);
                    playSynthesizedMockingjayWhistle();
                });
            }
        } catch (err) {
            console.warn('Error iniciando audio:', err);
            playSynthesizedMockingjayWhistle();
        }
    }

    function stopMockingjayAudio() {
        if (mockingjayAudio) {
            mockingjayAudio.pause();
            mockingjayAudio.currentTime = 0;
        }
    }

    function showHungerGamesTribute(isAttending) {
        let overlay = document.getElementById('hungerGamesTributeToast');

        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'hungerGamesTributeToast';
            overlay.className = 'tribute-toast';
            overlay.setAttribute('role', 'dialog');
            overlay.setAttribute('aria-modal', 'true');
            overlay.innerHTML = `
                <div class="tribute-card">
                    <div class="tribute-media-frame" id="tributeMediaFrame">
                        <img
                            id="tributeGif"
                            class="tribute-gif"
                            src=""
                            alt="Emblema del Sinsajo de Los Juegos del Hambre"
                        />
                    </div>
                    <span class="tribute-kicker">DISTRITO DEL BANQUETE · CAPITOLIO</span>
                    <h3 class="tribute-title" id="tributeTitle"></h3>
                    <p class="tribute-quote" id="tributeQuote"></p>
                    <button type="button" class="btn-solid" id="closeTributeBtn">
                        Que la suerte nos acompañe
                    </button>
                </div>
            `;
            document.body.appendChild(overlay);

            overlay.addEventListener('click', (e) => {
                if (e.target === overlay || e.target.id === 'closeTributeBtn') {
                    overlay.classList.remove('is-visible');
                    stopMockingjayAudio();
                }
            });
        }

        const mediaFrameEl = overlay.querySelector('#tributeMediaFrame');
        const gifEl = overlay.querySelector('#tributeGif');
        const titleEl = overlay.querySelector('#tributeTitle');
        const quoteEl = overlay.querySelector('#tributeQuote');
        const cardEl = overlay.querySelector('.tribute-card');

        if (isAttending) {
            titleEl.textContent = '¡Que comiencen los Juegos del Hambre!';
            quoteEl.textContent =
                'Tu tributo ha quedado registrado para el gran banquete. Entrena el apetito, prepara tus mejores galas... y que la suerte esté siempre de vuestra parte.';

            if (mediaFrameEl && gifEl) {
                mediaFrameEl.hidden = false;
                gifEl.src = `${MOCKINGJAY_GIF_URL}?t=${Date.now()}`;
            }

            playMockingjayWhistle();
        } else {
            titleEl.textContent = 'Tributo retirado de la arena';
            quoteEl.textContent =
                'Hemos recibido tu respuesta. Te echaremos de menos en el banquete, pero que la suerte esté siempre de tu parte.';

            playMockingjayWhistle();

            if (mediaFrameEl) {
                mediaFrameEl.hidden = true;
            }
            if (gifEl) {
                gifEl.src = '';
            }
        }

        // Genera ascuas doradas ascendentes dentro de la tarjeta
        if (cardEl && !prefersReducedMotion()) {
            for (let i = 0; i < 16; i++) {
                const ember = document.createElement('span');
                ember.className = 'tribute-spark';
                ember.style.left = `${Math.random() * 90 + 5}%`;
                ember.style.animationDelay = `${(Math.random() * 0.7).toFixed(2)}s`;
                ember.style.setProperty('--ember-x', `${(Math.random() * 50 - 25).toFixed(1)}px`);
                cardEl.appendChild(ember);
                setTimeout(() => ember.remove(), 3100);
            }
        }

        requestAnimationFrame(() => {
            overlay.classList.add('is-visible');
        });
    }

    // El guiño aparece cuando la confirmación se ha guardado de verdad (no antes de saber si falló)
    document.addEventListener('rsvp:saved', (e) => {
        showHungerGamesTribute(!!(e.detail && e.detail.attending));
    });
})();

// Frase friki aleatoria en cada tarjeta del programa (Harry Potter / Star Wars)
(function () {
    const QUOTES = {
        precoctel: [
            '«Llegad al andén 9¾: el tren no espera a nadie.»',
            '«Este es el camino... bienvenidos a Hogwarts.»',
            '«Una gran aventura os espera: haced la maleta.»',
            '«Hace mucho tiempo, en una galaxia muy lejana... empezaba la fiesta.»',
            '«Las puertas se abren: entrad sin miedo.»'
        ],
        ceremonia: [
            '«Te quiero.» — «Lo sé.»',
            '«Siempre.»',
            '«Prometo solemnemente que mis intenciones son buenas.»',
            '«Que la Fuerza os una por siempre.»',
            '«Os declaro unidos en la Fuerza y en la magia.»'
        ],
        coctel: [
            '«Estas no son las copas vacías que buscáis.»',
            '«¡Un brindis con cerveza de mantequilla!»',
            '«Accio, copa de champán.»',
            '«Salud, vosotros, y que la Fuerza os acompañe.»',
            '«Wingardium Leviosa… ¡y arriba esas copas!»'
        ],
        cena: [
            '«Comer o no comer: no hay probar.»',
            '«Que empiece el banquete: ¡a comer!»',
            '«Hay más hambre en esta mesa que en toda la galaxia.»',
            '«Dobby no ha envenenado el menú.»',
            '«Un banquete que ni el Gran Comedor se atrevería a igualar.»'
        ],
        contacto: [
            '«Una lechuza, un holograma o un mensaje: vosotros ya sabéis cómo.»',
            '«Enviad una lechuza… o un WhatsApp, que llega antes.»',
            '«Ayudadnos, Obi-Wan Kenobi… no, mejor escribidnos directamente.»',
            '«Utilizad el canal habitual: la Fuerza lo transmite.»',
            '«Si necesitáis algo, el patronus ya sabe dónde encontrarnos.»'
        ],
        astrocazas: [
            '«Aterriza donde te digan: la Fuerza no cubre los desperfectos.»',
            '«Tengo un mal presentimiento… sobre el hueco para aparcar.»',
            '«Reduce a velocidad sublumínica al acercarte a la finca.»',
            '«Ala-Y sí, Estrella de la Muerte no.»',
            '«Que no te vea el Halcón Milenario aparcando mal.»'
        ],
        escobas: [
            '«Prohibido volar sin permiso del Ministerio.»',
            '«Nimbus, Saeta de Fuego o Barredora: todas bienvenidas, menos la de quidditch.»',
            '«Recordad: nada de lanzar quaffles dentro del salón.»',
            '«Aparcad la escoba en el cobertizo… y no os olvidéis el hechizo anti-robos.»',
            '«Escobas sí, bludgers no.»'
        ],
        parking: [
            '«Esta vez el coche no se lo come el Sauce Boxeador.»',
            '«Plazas de sobra, ni siquiera hace falta un hechizo de extensión indetectable.»',
            '«Aparcar aquí es más fácil que ganar a Han Solo al sabacc.»',
            '«Un hueco para cada coche, nave y escoba.»',
            '«Aparcamiento garantizado: lo juramos por la Fuerza.»'
        ],
        castillos: [
            '«Mantened a los pequeños felices y la fiesta será eterna.»',
            '«Salta, salta, joven padawan.»',
            '«Un castillo hinchable… ¡y sin necesidad de varita!»',
            '«Que la Fuerza de los saltos te acompañe.»',
            '«Alohomora: ¡se abren las puertas del castillo!»'
        ],
        monitores: [
            '«Estarán en buenas manos: los mejores Jedi y magos cuidan de ellos.»',
            '«Los pequeños están a salvo: Dumbledore aprobaría esta guardería.»',
            '«Hacedlo o no lo hagáis: no hay que intentar… pero ellos lo harán genial.»',
            '«Mini aprendices de mago, protegidos por la Fuerza.»',
            '«Expecto Patronum: ¡diversión garantizada!»'
        ],
        vestimenta: [
            '«Los colores de la Casa Gryffindor son bienvenidos.»',
            '«Cualquier color menos el de un Stormtrooper o un Dementor.»',
            '«Vístete como si fueras a la Gala de Hogwarts.»',
            '«Que tu look haga que hasta Yoda diga: impresionante.»',
            '«Brilla como un cristal kyber.»'
        ],
        barra: [
            '«¡Es una trampa!»: nadie se va a casa antes de las 4:30.',
            '«Travesura realizada… ¡a bailar hasta el amanecer!»',
            '«Yo soy tu padre… y hoy invito a la ronda.»',
            '«Que el ritmo os acompañe.»',
            '«Expecto Patronum… ¡contra el sueño!»'
        ]
    };

    document.querySelectorAll('[data-quote]').forEach((el) => {
        const list = QUOTES[el.dataset.quote];
        if (list && list.length) {
            el.textContent = list[Math.floor(Math.random() * list.length)];
        }
    });
})();

// Magia en las tarjetas: aparición escalonada y chispas al pasar el ratón
(function () {
    const cards = document.querySelectorAll('.map-card, .cards-grid > .paper-card');
    if (!cards.length) return;

    // Aparición al hacer scroll
    cards.forEach((card, i) => {
        card.classList.add('reveal');
        if (card.classList.contains('paper-card')) card.style.setProperty('--delay', (i % 3) * 0.12 + 's');
    });
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        cards.forEach((card) => io.observe(card));
    } else {
        cards.forEach((card) => card.classList.add('in-view'));
    }

    // Chispas siguiendo el ratón
    let last = 0;
    cards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const now = performance.now();
            if (now - last < 45) return;
            last = now;
            const rect = card.getBoundingClientRect();
            const spark = document.createElement('span');
            spark.className = 'magic-spark';
            spark.style.left = e.clientX - rect.left - 4 + 'px';
            spark.style.top = e.clientY - rect.top - 4 + 'px';
            spark.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
            spark.style.setProperty('--dy', (Math.random() * 60 - 10) + 'px');
            card.appendChild(spark);
            setTimeout(() => spark.remove(), 900);
        });
    });
})();

// Chispas automáticas en la tarjeta de los nombres
(function () {
    const card = document.querySelector('.inner-reveal-card');
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setInterval(() => {
        if (document.hidden || !card.closest('.gatefold-scene.zoom-in')) return;
        const spark = document.createElement('span');
        spark.className = 'magic-spark';
        spark.style.left = Math.random() * 100 + '%';
        spark.style.top = 20 + Math.random() * 70 + '%';
        spark.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');
        spark.style.setProperty('--dy', (-20 - Math.random() * 40) + 'px');
        card.appendChild(spark);
        setTimeout(() => spark.remove(), 900);
    }, 160);
})();

// Estrellas titilantes extra en la tarjeta de los nombres
(function () {
    const card = document.querySelector('.inner-reveal-card');
    if (!card) return;
    const spots = [
        [6, 10, 0.9], [22, 6, 0.6], [40, 12, 0.8], [62, 5, 0.6], [80, 14, 0.7],
        [4, 45, 0.7], [94, 48, 0.9], [10, 82, 0.8], [30, 90, 0.6],
        [52, 86, 0.9], [72, 92, 0.6], [92, 80, 0.8]
    ];
    spots.forEach(([x, y, size], i) => {
        const star = document.createElement('span');
        star.className = 'magic-star';
        star.textContent = i % 3 === 0 ? '✧' : '✦';
        star.style.left = x + '%';
        star.style.top = y + '%';
        star.style.fontSize = size + 'rem';
        star.style.setProperty('--dur', (2.2 + (i % 4) * 0.7) + 's');
        star.style.setProperty('--delay', (1.5 + i * 0.35) + 's');
        card.appendChild(star);
    });
})();

// Estrellas titilantes en la portada (sobre las puertas, giran con ellas al abrirse)
(function () {
    const doors = document.querySelectorAll('.door .door-content');
    if (!doors.length) return;

    doors.forEach((content, doorIndex) => {
        const isLeft = doorIndex === 0;
        for (let i = 0; i < 14; i++) {
            let x, y;
            // Se evita la zona del sello (borde central, a media altura)
            do {
                x = 4 + Math.random() * 88;
                y = 4 + Math.random() * 90;
            } while ((isLeft ? x > 62 : x < 38) && y > 28 && y < 72);

            const star = document.createElement('span');
            star.className = 'cover-star';
            star.textContent = Math.random() < 0.3 ? '✧' : '✦';
            star.style.left = x + '%';
            star.style.top = y + '%';
            star.style.fontSize = (0.6 + Math.random() * 0.9).toFixed(2) + 'rem';
            star.style.setProperty('--dur', (2.6 + Math.random() * 2.6).toFixed(1) + 's');
            star.style.setProperty('--delay', (Math.random() * 4).toFixed(1) + 's');
            content.appendChild(star);
        }
    });
})();

// Parallax con el ratón en el fondo de la tarjeta de los nombres (solo ordenadores con ratón)
(function () {
    const layers = document.querySelectorAll('.plx');
    const overlay = document.getElementById('gatefoldOverlay');
    if (!layers.length || !overlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    function populate(layer, count, build) {
        for (let i = 0; i < count; i++) {
            const el = build();
            el.style.left = Math.random() * 100 + '%';
            el.style.top = Math.random() * 100 + '%';
            layer.appendChild(el);
        }
    }

    const far = document.querySelector('.plx-far');
    const mid = document.querySelector('.plx-mid');
    const near = document.querySelector('.plx-near');

    // Lejos: puntitos de luz
    populate(far, 46, () => {
        const d = document.createElement('span');
        d.className = 'plx-dot';
        const s = 3 + Math.random() * 5;
        d.style.width = d.style.height = s + 'px';
        d.style.opacity = (0.35 + Math.random() * 0.4).toFixed(2);
        return d;
    });

    // Medio y cerca: estrellas que titilan, más grandes cuanto más cerca
    function starBuilder(minRem, maxRem) {
        return () => {
            const s = document.createElement('span');
            s.className = 'plx-star';
            s.textContent = Math.random() < 0.3 ? '✧' : '✦';
            s.style.fontSize = (minRem + Math.random() * (maxRem - minRem)).toFixed(2) + 'rem';
            s.style.setProperty('--dur', (3 + Math.random() * 3).toFixed(1) + 's');
            s.style.setProperty('--delay', (Math.random() * 4).toFixed(1) + 's');
            return s;
        };
    }
    populate(mid, 22, starBuilder(0.7, 1.2));
    populate(near, 10, starBuilder(1.3, 2.1));

    // Movimiento suavizado hacia la posición del ratón
    let targetX = 0, targetY = 0, curX = 0, curY = 0, running = true;

    document.addEventListener('mousemove', (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function frame() {
        if (!running) return;
        // Cuando la portada desaparece del todo, se deja de animar
        if (overlay.style.display === 'none') {
            running = false;
            return;
        }
        curX += (targetX - curX) * 0.06;
        curY += (targetY - curY) * 0.06;
        layers.forEach((layer) => {
            const depth = parseFloat(layer.dataset.depth) || 10;
            layer.style.transform = `translate3d(${(-curX * depth).toFixed(2)}px, ${(-curY * depth).toFixed(2)}px, 0)`;
        });
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();

// Fondo con parallax muy sutil al hacer scroll (motas y estrellas doradas casi transparentes)
(function () {
    const scroller = document.querySelector('.invitation-scroll-area');
    if (!scroller) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isFine = window.matchMedia('(pointer: fine)').matches;
    // Capas: cuanto más lejos, más lenta; la cercana se mueve algo más
    const LAYERS = [
        { factor: 0.05, dots: isFine ? 22 : 10, stars: 0, size: [4, 9] },
        { factor: 0.1, dots: 0, stars: isFine ? 12 : 6, size: [0.8, 1.2] },
        { factor: 0.16, dots: 0, stars: isFine ? 6 : 3, size: [1.3, 1.9] }
    ];

    const root = document.createElement('div');
    root.className = 'bg-parallax';
    root.setAttribute('aria-hidden', 'true');
    document.body.appendChild(root);

    const layers = LAYERS.map((cfg) => {
        const el = document.createElement('div');
        el.className = 'bgp-layer';
        root.appendChild(el);
        return { cfg, el, built: false };
    });

    function build() {
        const viewH = window.innerHeight;
        const totalScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
        layers.forEach((layer, index) => {
            const { cfg, el } = layer;
            // La capa necesita ser más alta que la pantalla para cubrir todo el recorrido
            const height = viewH + totalScroll * cfg.factor;
            el.style.height = height + 'px';
            el.textContent = '';

            if (index === 0) {
                const glow = document.createElement('div');
                glow.className = 'bgp-glow';
                glow.style.top = height * 0.15 + 'px';
                el.appendChild(glow);
                const glow2 = glow.cloneNode();
                glow2.style.top = height * 0.65 + 'px';
                el.appendChild(glow2);
            }

            for (let i = 0; i < cfg.dots; i++) {
                const d = document.createElement('span');
                d.className = 'bgp-dot';
                const s = cfg.size[0] + Math.random() * (cfg.size[1] - cfg.size[0]);
                d.style.width = d.style.height = s + 'px';
                d.style.left = Math.random() * 100 + '%';
                d.style.top = Math.random() * height + 'px';
                el.appendChild(d);
            }
            for (let i = 0; i < cfg.stars; i++) {
                const s = document.createElement('span');
                s.className = 'bgp-star';
                s.textContent = Math.random() < 0.3 ? '✧' : '✦';
                s.style.fontSize = (cfg.size[0] + Math.random() * (cfg.size[1] - cfg.size[0])).toFixed(2) + 'rem';
                s.style.left = Math.random() * 96 + '%';
                s.style.top = Math.random() * height + 'px';
                s.style.setProperty('--dur', (6 + Math.random() * 5).toFixed(1) + 's');
                s.style.setProperty('--delay', (Math.random() * 6).toFixed(1) + 's');
                el.appendChild(s);
            }
        });
        update();
    }

    function update() {
        const y = scroller.scrollTop;
        layers.forEach(({ cfg, el }) => {
            el.style.transform = `translate3d(0, ${(-y * cfg.factor).toFixed(1)}px, 0)`;
        });
    }

    let ticking = false;
    scroller.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            update();
            ticking = false;
        });
    }, { passive: true });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(build, 250);
    });

    // El alto del contenido se conoce del todo cuando acaba de cargar (mapa, fuentes…)
    build();
    window.addEventListener('load', () => setTimeout(build, 400));
})();
