document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Stamp Animation
    const bigStamp = document.getElementById('big-stamp');
    if (bigStamp) {
        setTimeout(() => {
            bigStamp.classList.add('stamped');
        }, 500);
    }

    // 2. News Category Toggling
    const categoryButtons = document.querySelectorAll('.category-btn');
    const newsCards = document.querySelectorAll('.news-card');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');

            // Update active button state
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter news cards
            newsCards.forEach(card => {
                if (card.getAttribute('data-category') === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 3. Current Year in Footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 4. Smooth Scrolling for Navigation Links (native browser behavior is already set in CSS, but this ensures compatibility)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Hamburger Menu Logic
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cierra el menú cuando se hace clic en un enlace (para mobile)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 6. Dynamic News Expansion (Immersive Reading)
    // Datos simulados (texto extenso)
    const newsContent = {
        'Reforma Educativa en Debate': {
            author: 'Por Redacción Política',
            body: '<p>El día de hoy se presentaron en el congreso una serie de medidas que buscan reestructurar la educación básica. Estas reformas han despertado debates en diversos sectores, subrayando la importancia de adaptar la enseñanza a las nuevas tecnologías y metodologías.</p><p>Entre los puntos más destacados se encuentra la inclusión obligatoria de materias relacionadas con programación, inteligencia artificial y ética digital en todos los niveles primarios y secundarios. Los defensores argumentan que esto preparará a las futuras generaciones para un mercado laboral en constante evolución.</p><p>Sin embargo, críticos de la reforma señalan la falta de presupuesto y de capacitación docente como los principales obstáculos para una implementación exitosa. "¿De qué sirve una computadora si el techo del aula se cae a pedazos?", sentenció uno de los líderes sindicales durante las manifestaciones de esta mañana.</p><p>El Gobierno ha prometido un plan de inversión de 500 millones a lo largo de cinco años para reacondicionar la infraestructura escolar, aunque los detalles de este despliegue aún son ambiguos. La sociedad civil exige mecanismos de transparencia para asegurar que los fondos lleguen a donde realmente se necesitan.</p><p>Se espera que la próxima semana comiencen las sesiones de debate en la comisión de educación, donde distintos expertos, rectores de universidades y representantes del ámbito privado expondrán sus perspectivas. El resultado de estas reuniones será determinante para el futuro del proyecto de ley.</p>'
        },
        'Juventud y Política Local': {
            author: 'Por Ana Gómez',
            body: '<p>La participación de los jóvenes ha sido fundamental en los últimos cabildos. Distintas agrupaciones han propuesto ordenanzas para el desarrollo cultural y sustentable de las comunidades, demostrando un compromiso cívico sin precedentes.</p><p>A diferencia de años anteriores, donde la apatía parecía dominar el escenario político juvenil, hoy observamos una movilización asombrosa en torno a causas específicas: ecología, derechos civiles y transparencia gubernamental. Los jóvenes ya no esperan a ser invitados a la mesa; están construyendo sus propias plataformas.</p><p>Un ejemplo claro es la reciente "Asociación por la Riada", un colectivo de menores de 25 años que logró reunir más de diez mil firmas para detener un proyecto inmobiliario que amenazaba un humedal protegido. Su estrategia combinó activismo tradicional con campañas virales en redes sociales.</p><p>Analistas coinciden en que los partidos políticos tradicionales están teniendo dificultades para canalizar esta nueva energía. Las viejas estructuras jerárquicas chocan con dinámicas más horizontales y directas preferidas por las nuevas generaciones, quienes exigen respuestas rápidas y concretas.</p><p>El desafío para las próximas elecciones locales será ver cuántos de estos referentes juveniles deciden dar el salto a la política institucional y si lograrán mantener su identidad y frescura al integrarse al sistema que tantas veces critican.</p>'
        },
        'Cumbre Climática Global': {
            author: 'Por Equipo Internacional',
            body: '<p>Más de 50 delegaciones acordaron reducir sus emisiones de carbono en un 30% adicional para el próximo decenio. Líderes juveniles de todo el mundo tuvieron una participación destacada en la firma de este convenio histórico.</p><p>El acuerdo de "Compromiso Cero", como ha sido bautizado, establece penalizaciones económicas severas para los países que no cumplan con las metas progresivas. Un fondo global será administrado por un comité independiente para subsidiar la transición energética en países en vías de desarrollo.</p><p>La aparición de Greta Thunberg y otros activistas en el estrado principal marcó uno de los momentos más tensos y a la vez inspiradores de la cumbre. "Ustedes han agotado el tiempo de las promesas. Nosotros les exigimos acciones", declararon ante un auditorio colmado de diplomáticos.</p><p>A pesar del entusiasmo generalizado, algunos analistas económicos advierten sobre el impacto a corto plazo en industrias pesadas y extractivas. Se prevé una reestructuración dramática en el sector automotriz y en la matriz energética de naciones fuertemente dependientes de los combustibles fósiles.</p><p>La verdadera prueba de fuego no será la firma de este documento, sino la ratificación en cada parlamento nacional a lo largo de los próximos 12 meses. Mientras tanto, el reloj climático no se detiene.</p>'
        },
        'Nuevas Alianzas Comerciales': {
            author: 'Por Carlos Mendoza',
            body: '<p>Los recientes acuerdos han abierto las fronteras para un intercambio comercial más fluido. Se espera que esto fomente no solo la economía regional, sino el intercambio cultural entre las naciones involucradas.</p><p>El "Tratado del Sur" contempla la eliminación de aranceles para más de mil productos, con especial énfasis en innovación tecnológica, agricultura sostenible y servicios digitales. Las pequeñas y medianas empresas (PyMEs) son, en teoría, las mayores beneficiarias de esta apertura.</p><p>No obstante, gremios de productores locales temen ser avasallados por competidores internacionales que operan con menores costos laborales. El gobierno ha anunciado un programa de subsidios temporales para amortiguar el impacto, pero persiste la incertidumbre.</p><p>Más allá de lo económico, el tratado incluye un ambicioso programa de movilidad estudiantil y profesional. Se homologarán títulos de grado en diez áreas clave, facilitando que profesionales jóvenes puedan ejercer cruzando fronteras sin trabas burocráticas.</p><p>La implementación de este acuerdo tomará al menos cinco años en completarse plenamente. En un mundo cada vez más proteccionista, esta alianza regional surge como un experimento audaz que será observado muy de cerca por la comunidad internacional.</p>'
        },
        '¿Hacia dónde va la democracia?': {
            author: 'Por Editorial',
            body: '<p>Vivimos tiempos de cambios profundos donde la democracia representativa está siendo cuestionada. Los nuevos líderes se enfrentan al reto de escuchar una ciudadanía cada vez más informada y exigente.</p><p>La polarización política se ha acentuado por la dinámica de las redes sociales, donde los algoritmos recompensan la confrontación por encima del diálogo constructivo. Estamos perdiendo el "espacio común" necesario para el consenso.</p><p>Al mismo tiempo, la desconfianza en las instituciones tradicionales ha alcanzado niveles récord. Partidos políticos, grandes medios de comunicación y sindicatos están luchando por demostrar su relevancia en un siglo XXI marcado por la horizontalidad y la inmediatez.</p><p>La respuesta no pasa por abrazar autoritarismos salvadores, sino por profundizar la democracia. Herramientas de participación ciudadana directa, presupuestos participativos a gran escala y una mayor transparencia algorítmica son pasos urgentes.</p><p>El futuro exige una reinvención de lo cívico. Ser ciudadano hoy requiere mucho más que emitir un voto cada cuatro años; exige una vigilancia activa, un pensamiento crítico constante y, sobre todo, la voluntad de escuchar a quien piensa distinto.</p>'
        },
        'El Poder de la Palabra': {
            author: 'Por Luisa Fernández',
            body: '<p>El debate crítico es la esencia de toda sociedad libre. A través de la palabra no solo expresamos ideas, sino que moldeamos la realidad y tendemos puentes hacia el entendimiento mutuo.</p><p>En la antigua Atenas, la retórica era considerada un arte esencial para la vida pública. Hoy, parece que la rapidez de los 280 caracteres ha sustituido a la argumentación profunda. Hemos confundido la indignación visceral con el análisis racional.</p><p>La capacidad de articular un argumento complejo, de prever las objeciones del oponente y de responder con lógica y evidencia empírica es una competencia que debería enseñarse desde la escuela primaria. Es el antídoto más eficaz contra el fanatismo y la manipulación.</p><p>Afortunadamente, proyectos como las Olimpiadas de Debate o la Legislatura Juvenil están reverdeciendo esta tradición. En estos espacios, los jóvenes aprenden que equivocarse y cambiar de opinión no es un signo de debilidad, sino de madurez intelectual.</p><p>La palabra escrita y hablada tiene el poder de derribar muros. Cuando renunciamos al lenguaje, la única herramienta que queda para dirimir conflictos es la violencia. Proteger el poder de la palabra es, en definitiva, proteger nuestra propia humanidad.</p>'
        }
    };

    const newsGridCards = document.querySelectorAll('.news-card');

    // 1. Crear el contenedor Modal tipo Polaroid y añadirlo al body
    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'news-modal-overlay';
    modalOverlay.className = 'news-modal-overlay';
    document.body.appendChild(modalOverlay);

    function openNewsModal(cardTitle) {
        const data = newsContent[cardTitle];
        if (!data) return;

        // Limpiar contenido anterior
        modalOverlay.innerHTML = '';

        // Bloquear scroll de la página de fondo
        document.body.classList.add('modal-open');

        // Extraer imagen y fecha de la tarjeta origen
        let srcImg = '';
        let srcDate = '';
        newsGridCards.forEach(c => {
            if (c.querySelector('.news-title').textContent.trim() === cardTitle) {
                srcImg = c.querySelector('.news-image').src;
                const meta = c.querySelector('.news-meta');
                srcDate = meta ? meta.textContent : '';
            }
        });

        // Renderizar Estructura Polaroid
        modalOverlay.innerHTML = `
            <div class="news-modal">
                <div class="modal-tape"></div>
                <button class="close-modal-btn" id="close-modal-btn">&times;</button>
                <div class="news-modal-body-scroll" id="modal-body-scroll">
                    <img src="${srcImg}" class="news-modal-img" alt="${cardTitle}">
                    <h2 class="news-modal-title">${cardTitle}</h2>
                    <div class="news-modal-meta">
                        <span class="author">${data.author || 'Redacción'}</span>
                        <span class="date">${srcDate}</span>
                    </div>
                    <div class="news-modal-content">
                        ${data.body}
                    </div>
                </div>
            </div>
        `;

        // Mostrar con transición
        setTimeout(() => modalOverlay.classList.add('active'), 10);

        // Eventos de cierre
        document.getElementById('close-modal-btn').addEventListener('click', closeNewsModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeNewsModal();
        });

        // Configurar Diccionario (Kindle Style) en el interior del modal
        setupDictionary(document.getElementById('modal-body-scroll'));
    }

    function closeNewsModal() {
        modalOverlay.classList.remove('active');
        document.body.classList.remove('modal-open');
        removeTooltip();
    }

    // Eventos a las tarjetas de noticias
    newsGridCards.forEach(card => {
        const readMoreBtn = card.querySelector('.read-more');
        if (readMoreBtn) {
            readMoreBtn.addEventListener('click', function (e) {
                e.preventDefault();
                const title = card.querySelector('.news-title').textContent.trim();
                openNewsModal(title);
            });
        }
    });

    // --- Lógica del Diccionario Kindle (Versión Inteligente) ---
    let tooltip = null;

    function setupDictionary(container) {
        container.addEventListener('mouseup', handleSelection);
    }

    function removeTooltip() {
        if (tooltip && tooltip.parentNode) {
            tooltip.parentNode.removeChild(tooltip);
            tooltip = null;
        }
    }

    // Cierra si hacemos click fuera del recuadro
    document.addEventListener('mousedown', (e) => {
        if (tooltip && !tooltip.contains(e.target)) {
            removeTooltip();
        }
    });

    async function handleSelection(event) {
        setTimeout(async () => {
            const selection = window.getSelection();
            const text = selection.toString().trim();
            const words = text.split(/\s+/);

            // Requerimiento: > 2 chars, y EXACTAMENTE 1 palabra (para evitar frases completas)
            if (text.length > 2 && words.length === 1) {
                removeTooltip();

                const range = selection.getRangeAt(0);
                const rect = range.getBoundingClientRect();

                tooltip = document.createElement('div');
                tooltip.className = 'dict-tooltip';
                tooltip.innerHTML = '<div class="dict-loading">Consultando...</div>';

                let topPos = rect.top - 130;
                let isArrowUp = false;

                if (topPos < 100) {
                    topPos = rect.bottom + 10;
                    isArrowUp = true;
                }
                if (isArrowUp) tooltip.classList.add('arrow-up');

                let leftPos = rect.left + (rect.width / 2) - 130;
                leftPos = Math.max(10, Math.min(leftPos, window.innerWidth - 270));

                tooltip.style.left = `${leftPos}px`;
                tooltip.style.top = `${topPos}px`;
                document.body.appendChild(tooltip);

                const cleanWord = text.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/g, '').toLowerCase();
                if (!cleanWord) {
                    removeTooltip();
                    return;
                }

                try {
                    // 1. Intentar buscar en Español prioritariamente
                    let res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/es/${cleanWord}`);

                    if (res.ok) {
                        const data = await res.json();
                        renderDefinition(data[0]);
                    } else {
                        // 2. Si falla, intentar en Inglés (Detección indirecta)
                        let resEn = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${cleanWord}`);
                        if (resEn.ok) {
                            renderTranslationLink(text, "Palabra identificada en Inglés.");
                        } else {
                            // 3. Fallo total
                            renderFallback(text);
                        }
                    }
                } catch (err) {
                    renderFallback(text, "Error de red.");
                }
            } else {
                removeTooltip();
            }
        }, 10);
    }

    function renderDefinition(wordData) {
        const meaning = wordData.meanings[0];
        const pos = meaning.partOfSpeech || 'palabra';
        const def = meaning.definitions[0].definition;

        tooltip.innerHTML = `
            <div class="dict-word">${wordData.word}</div>
            <div class="dict-pos">${pos}</div>
            <div class="dict-def">${def}</div>
        `;
    }

    function renderTranslationLink(originalWord, message) {
        tooltip.innerHTML = `
            <div class="dict-word">${originalWord}</div>
            <div class="dict-pos" style="color:#d9534f">${message}</div>
            <div class="dict-error">
                <a href="https://translate.google.com/?sl=auto&tl=es&text=${encodeURIComponent(originalWord)}" target="_blank">
                    &rarr; Ver traducción
                </a>
            </div>
        `;
    }

    function renderFallback(originalWord, errorMsg = "No encontrada en el diccionario.") {
        tooltip.innerHTML = `
            <div class="dict-word">${originalWord}</div>
            <div class="dict-error">
                ${errorMsg}<br><br>
                <a href="https://translate.google.com/?sl=auto&tl=es&text=${encodeURIComponent(originalWord)}" target="_blank">
                    Buscar en traductor
                </a>
            </div>
        `;
    }
});
