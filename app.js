/**
 * GRIMORIO GUI — NENGEBIT:TELECOM
 * Lógica de interacción pura sin dependencias externas.
 * Todos los datos en canales, auditoría y perfil son demostrativos locales.
 */

const CHANNELS_CATALOG = [
    {
        id: 'nl-cli',
        index: '01',
        title: 'Traductor NL → CLI',
        category: 'Demostración visual',
        shortDesc: 'Convierte intenciones operativas en lenguaje controlado hacia sintaxis estructurada multi-fabricante.',
        scopeNote: 'Prototipo conceptual: ilustra el flujo de intención controlada hacia comandos validados sin generar cambios reales.',
        iconPaths: ['M6 9l5 5-5 5', 'M13 19h8']
    },
    {
        id: 'auditor',
        index: '02',
        title: 'Auditor de Cumplimiento',
        category: 'Consola demo',
        shortDesc: 'Evalúa configuraciones frente a reglas deterministas detectando desviaciones, estados inciertos y riesgos.',
        scopeNote: 'Integrado visualmente con el Panel de Auditoría inferior usando hallazgos ficticios demostrativos.',
        iconPaths: ['M12 3l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z', 'M9 12l2 2 4-4']
    },
    {
        id: 'workspace',
        index: '03',
        title: 'Workspace',
        category: 'Espacio conceptual',
        shortDesc: 'Área unificada para inspeccionar sesiones, contrastar cambios y revisar líneas no reconocidas.',
        scopeNote: 'Diseño modular orientado a mantener trazabilidad visual entre origen, estado IR y observaciones.',
        iconPaths: ['M4 5h16v14H4z', 'M4 10h16', 'M10 10v9']
    },
    {
        id: 'repositorio',
        index: '04',
        title: 'Repositorio Grimorios',
        category: 'Biblioteca demo',
        shortDesc: 'Compendio curado de bloques reproducibles y referencias documentales verificables por versión.',
        scopeNote: 'Organiza patrones por familia de sistema operativo evitando extrapolaciones inseguras entre versiones.',
        iconPaths: ['M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z', 'M9 9h6', 'M9 13h6']
    },
    {
        id: 'normativa',
        index: '05',
        title: 'Matriz Normativa',
        category: 'Estándares ISO / ITU-T',
        shortDesc: 'Alineación conceptual con marcos ISO/IEC 27001, ISO/IEC 27002 y recomendaciones ITU-T X.805.',
        scopeNote: 'Mapea controles de acceso administrativo, cifrado de gestión y segmentación hacia referencias normativas.',
        iconPaths: ['M4 6h16M4 12h16M4 18h10', 'M18 15l2 2 4-4']
    },
    {
        id: 'multivendor',
        index: '06',
        title: 'Engine Multi-Vendor',
        category: 'Arquitectura modular',
        shortDesc: 'Modelo intermedio independiente del fabricante para adaptar Cisco IOS, RouterOS, Junos o VRP sin mezclar reglas.',
        scopeNote: 'Arquitectura preparada para adaptadores separados por dialecto sin asumir equivalencias automáticas.',
        iconPaths: ['M12 3v6M12 15v6M3 12h6M15 12h6', 'M9 9h6v6H9z']
    }
];

const DEMO_AUDIT_ROWS = [
    {
        ruleId: 'GRM-DEMO-01',
        vendorDevice: 'Cisco IOS (Simulado R-Edge-01)',
        standard: 'ISO/IEC 27001',
        severity: 'critical',
        status: 'fail',
        finding: 'Servidor HTTP administrativo en claro activo (ip http server).'
    },
    {
        ruleId: 'GRM-DEMO-02',
        vendorDevice: 'Cisco IOS (Simulado R-Edge-01)',
        standard: 'ITU-T X.805',
        severity: 'critical',
        status: 'fail',
        finding: 'Líneas VTY permiten Telnet sin cifrado junto a SSH.'
    },
    {
        ruleId: 'GRM-DEMO-03',
        vendorDevice: 'MikroTik RouterOS (Simulado CCR-Lab)',
        standard: 'ISO/IEC 27001',
        severity: 'high',
        status: 'fail',
        finding: '/ip/ssh configurado con strong-crypto=no.'
    },
    {
        ruleId: 'GRM-DEMO-04',
        vendorDevice: 'MikroTik RouterOS (Simulado CRS-Lab)',
        standard: 'Operativa',
        severity: 'medium',
        status: 'warning',
        finding: 'Hardware Offload pendiente de confirmación del switch chip.'
    },
    {
        ruleId: 'GRM-DEMO-05',
        vendorDevice: 'Juniper Junos (Simulado SRX-Demo)',
        standard: 'ITU-T X.805',
        severity: 'high',
        status: 'warning',
        finding: 'Reglas de logging remoto incompletas en captura parcial.'
    },
    {
        ruleId: 'GRM-DEMO-06',
        vendorDevice: 'Huawei VRP (Simulado NE-Demo)',
        standard: 'ISO/IEC 27001',
        severity: 'low',
        status: 'pass',
        finding: 'Sincronización NTP configurada con servidores explícitos (simulado).'
    }
];

const AVATAR_STYLES = [
    { id: 'sentinel', label: 'Centinela' },
    { id: 'architect', label: 'Arquitecto' },
    { id: 'explorer', label: 'Explorador' }
];

const AVATAR_COLORS = [
    { id: 'cobalt', hex: '#3b82f6', label: 'Cobalto' },
    { id: 'cyan', hex: '#38bdf8', label: 'Cian' },
    { id: 'violet', hex: '#818cf8', label: 'Violeta' },
    { id: 'emerald', hex: '#34d399', label: 'Esmeralda' }
];

const AVATAR_ACCESSORIES = [
    { id: 'visor', label: 'Visor Óptico' },
    { id: 'headset', label: 'Diadema NOC' },
    { id: 'halo', label: 'Halo Rúnico' },
    { id: 'none', label: 'Ninguno' }
];

function createSvgNode(tag, attrs = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, String(v));
    }
    return node;
}

function clearNode(node) {
    while (node.firstChild) {
        node.removeChild(node.firstChild);
    }
}

/**
 * 1. Pointer Spotlight suave con CSS variables --mouse-x y --mouse-y.
 */
function initPointerSpotlight() {
    const rootStyle = document.documentElement.style;
    let rafId = null;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;

    const flush = () => {
        rafId = null;
        rootStyle.setProperty('--mouse-x', `${targetX}px`);
        rootStyle.setProperty('--mouse-y', `${targetY}px`);
    };

    window.addEventListener('pointermove', (ev) => {
        targetX = ev.clientX;
        targetY = ev.clientY;
        if (rafId === null) {
            rafId = window.requestAnimationFrame(flush);
        }
    }, { passive: true });
}

/**
 * 2. Header adaptativo al scroll + menú móvil accesible.
 */
function initHeaderNavigation() {
    const header = document.getElementById('site-header');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = drawer.querySelectorAll('a');

    const syncScroll = () => {
        if (window.scrollY > 36) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    };
    window.addEventListener('scroll', syncScroll, { passive: true });
    syncScroll();

    const setDrawer = (open) => {
        drawer.hidden = !open;
        toggleBtn.setAttribute('aria-expanded', String(open));
    };

    toggleBtn.addEventListener('click', () => {
        setDrawer(drawer.hidden);
    });

    drawerLinks.forEach((link) => {
        link.addEventListener('click', () => setDrawer(false));
    });

    window.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && !drawer.hidden) {
            setDrawer(false);
            toggleBtn.focus();
        }
    });
}

/**
 * 3. Aparición progresiva al hacer scroll con fallback inmediato si reduce motion.
 */
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-on-scroll');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver !== 'function') {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
}

/**
 * 4. Canales del Grimorio interactivos (6 módulos + panel de detalle).
 */
function initChannelsSection() {
    const grid = document.getElementById('channels-grid');
    const detailPanel = document.getElementById('channel-detail-panel');
    let selectedId = CHANNELS_CATALOG[0].id;

    function renderDetail(channel) {
        clearNode(detailPanel);

        const head = document.createElement('div');
        head.className = 'channel-detail-head';

        const title = document.createElement('strong');
        title.textContent = `Canal ${channel.index} · ${channel.title}`;

        const badge = document.createElement('span');
        badge.className = 'channel-badge';
        badge.textContent = channel.category;

        head.append(title, badge);

        const desc = document.createElement('p');
        desc.textContent = channel.shortDesc;

        const scope = document.createElement('p');
        scope.textContent = `Alcance: ${channel.scopeNote}`;

        detailPanel.append(head, desc, scope);
    }

    function renderGrid() {
        clearNode(grid);
        CHANNELS_CATALOG.forEach((ch) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `glass-panel channel-card${ch.id === selectedId ? ' is-selected' : ''}`;
            btn.setAttribute('role', 'listitem');
            btn.setAttribute('aria-pressed', String(ch.id === selectedId));
            btn.dataset.channelId = ch.id;

            const top = document.createElement('div');
            top.className = 'channel-top';

            const iconBox = document.createElement('span');
            iconBox.className = 'channel-icon';
            iconBox.setAttribute('aria-hidden', 'true');
            const svg = createSvgNode('svg', { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
            ch.iconPaths.forEach((d) => svg.appendChild(createSvgNode('path', { d })));
            iconBox.appendChild(svg);

            const idx = document.createElement('span');
            idx.className = 'channel-index';
            idx.textContent = ch.index;
            top.append(iconBox, idx);

            const title = document.createElement('h3');
            title.className = 'channel-title';
            title.textContent = ch.title;

            const desc = document.createElement('p');
            desc.className = 'channel-desc';
            desc.textContent = ch.shortDesc;

            const badge = document.createElement('span');
            badge.className = 'channel-badge';
            badge.textContent = ch.category;

            btn.append(top, title, desc, badge);
            btn.addEventListener('click', () => {
                selectedId = ch.id;
                renderGrid();
                renderDetail(ch);
            });

            grid.appendChild(btn);
        });
    }

    renderGrid();
    renderDetail(CHANNELS_CATALOG[0]);
}

/**
 * 5. Consola de Auditoría interactiva con filtros combinados (datos ficticios).
 */
function initAuditConsole() {
    const kpiStrip = document.getElementById('audit-kpi-strip');
    const sevHost = document.getElementById('severity-pills');
    const statusHost = document.getElementById('status-pills');
    const searchInput = document.getElementById('audit-search-input');
    const tbody = document.getElementById('audit-table-body');
    const emptyMsg = document.getElementById('audit-empty-state');

    const state = {
        severity: 'all',
        status: 'all',
        query: ''
    };

    const severities = [
        { id: 'all', label: 'Todas' },
        { id: 'critical', label: 'Crítica' },
        { id: 'high', label: 'Alta' },
        { id: 'medium', label: 'Media' },
        { id: 'low', label: 'Baja' }
    ];

    const statuses = [
        { id: 'all', label: 'Todos' },
        { id: 'fail', label: 'Fail' },
        { id: 'warning', label: 'Warning' },
        { id: 'pass', label: 'Pass (Sim.)' }
    ];

    const sevLabels = { critical: 'Crítica', high: 'Alta', medium: 'Media', low: 'Baja' };
    const statusLabels = { fail: 'Fail', warning: 'Warning', pass: 'Pass' };

    function renderKpis(filtered) {
        clearNode(kpiStrip);
        const failCount = filtered.filter((r) => r.status === 'fail').length;
        const warnCount = filtered.filter((r) => r.status === 'warning').length;
        const critCount = filtered.filter((r) => r.severity === 'critical').length;

        const cards = [
            { label: 'Reglas visibles (Demo)', value: `${filtered.length} / ${DEMO_AUDIT_ROWS.length}` },
            { label: 'Fallos simulados', value: String(failCount) },
            { label: 'Críticas visibles', value: String(critCount) },
            { label: 'Advertencias visibles', value: String(warnCount) }
        ];

        cards.forEach((c) => {
            const box = document.createElement('div');
            box.className = 'glass-panel kpi-glass';
            const lbl = document.createElement('span');
            lbl.className = 'kpi-label';
            lbl.textContent = c.label;
            const val = document.createElement('strong');
            val.className = 'kpi-val';
            val.textContent = c.value;
            box.append(lbl, val);
            kpiStrip.appendChild(box);
        });
    }

    function renderPills(host, options, activeId, onPick) {
        clearNode(host);
        options.forEach((opt) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `filter-pill${opt.id === activeId ? ' is-active' : ''}`;
            btn.textContent = opt.label;
            btn.setAttribute('aria-pressed', String(opt.id === activeId));
            btn.addEventListener('click', () => onPick(opt.id));
            host.appendChild(btn);
        });
    }

    function renderRows() {
        const q = state.query.trim().toLowerCase();
        const filtered = DEMO_AUDIT_ROWS.filter((row) => {
            if (state.severity !== 'all' && row.severity !== state.severity) return false;
            if (state.status !== 'all' && row.status !== state.status) return false;
            if (q.length > 0) {
                const hay = `${row.ruleId} ${row.vendorDevice} ${row.standard} ${row.finding}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        renderKpis(filtered);
        clearNode(tbody);
        emptyMsg.hidden = filtered.length > 0;

        filtered.forEach((row) => {
            const tr = document.createElement('tr');

            const tdRule = document.createElement('td');
            tdRule.textContent = row.ruleId;

            const tdVendor = document.createElement('td');
            tdVendor.textContent = row.vendorDevice;

            const tdStd = document.createElement('td');
            tdStd.textContent = row.standard;

            const tdSev = document.createElement('td');
            const sevBadge = document.createElement('span');
            sevBadge.className = `sev-badge sev-badge--${row.severity}`;
            sevBadge.textContent = sevLabels[row.severity] || row.severity;
            tdSev.appendChild(sevBadge);

            const tdStatus = document.createElement('td');
            const stBadge = document.createElement('span');
            stBadge.className = `sev-badge sev-badge--${row.status === 'fail' ? 'critical' : (row.status === 'warning' ? 'high' : 'pass')}`;
            stBadge.textContent = statusLabels[row.status] || row.status;
            tdStatus.appendChild(stBadge);

            const tdFinding = document.createElement('td');
            tdFinding.textContent = row.finding;

            tr.append(tdRule, tdVendor, tdStd, tdSev, tdStatus, tdFinding);
            tbody.appendChild(tr);
        });
    }

    const redrawAll = () => {
        renderPills(sevHost, severities, state.severity, (id) => {
            state.severity = id;
            redrawAll();
        });
        renderPills(statusHost, statuses, state.status, (id) => {
            state.status = id;
            redrawAll();
        });
        renderRows();
    };

    searchInput.addEventListener('input', () => {
        state.query = searchInput.value;
        renderRows();
    });

    redrawAll();
}

/**
 * 6. Personalizador de Avatar + Formulario local demostrativo sin envío de red.
 */
function initProfileStudio() {
    const svgHost = document.getElementById('avatar-svg-host');
    const namePreview = document.getElementById('preview-operator-name');
    const metaPreview = document.getElementById('preview-operator-meta');
    const styleHost = document.getElementById('avatar-style-buttons');
    const colorHost = document.getElementById('avatar-color-buttons');
    const accHost = document.getElementById('avatar-accessory-buttons');
    const randomBtn = document.getElementById('randomize-avatar-btn');
    const form = document.getElementById('profile-demo-form');
    const aliasInput = document.getElementById('operator-alias');
    const emailInput = document.getElementById('operator-email');
    const orgInput = document.getElementById('operator-org');
    const roleSelect = document.getElementById('operator-role');
    const feedback = document.getElementById('profile-feedback');

    const avatarState = {
        style: 'sentinel',
        color: '#3b82f6',
        accessory: 'visor'
    };

    function drawAvatarSvg() {
        clearNode(svgHost);
        const svg = createSvgNode('svg', { viewBox: '0 0 96 96', width: '96', height: '96', fill: 'none' });

        // Base cristalina
        svg.appendChild(createSvgNode('rect', {
            x: '4', y: '4', width: '88', height: '88', rx: '22',
            fill: 'rgba(15, 23, 42, 0.85)', stroke: avatarState.color, 'stroke-width': '2'
        }));

        if (avatarState.accessory === 'halo') {
            svg.appendChild(createSvgNode('ellipse', {
                cx: '48', cy: '18', rx: '22', ry: '5',
                stroke: avatarState.color, 'stroke-width': '2'
            }));
        }

        // Hombros según arquetipo
        const shoulderPath = avatarState.style === 'architect'
            ? 'M20 82c4-16 14-22 28-22s24 6 28 22'
            : (avatarState.style === 'explorer'
                ? 'M22 82l8-18h36l8 18'
                : 'M18 84c3-19 16-26 30-26s27 7 30 26');
        svg.appendChild(createSvgNode('path', {
            d: shoulderPath, fill: 'rgba(255,255,255,0.08)', stroke: avatarState.color, 'stroke-width': '1.8'
        }));

        // Cabeza
        svg.appendChild(createSvgNode('circle', {
            cx: '48', cy: '41', r: '16', fill: '#1e293b', stroke: 'rgba(255,255,255,0.35)', 'stroke-width': '1.6'
        }));

        // Accesorios técnicos
        if (avatarState.accessory === 'visor') {
            svg.appendChild(createSvgNode('rect', {
                x: '35', y: '36', width: '26', height: '8', rx: '4',
                fill: avatarState.color, opacity: '0.85'
            }));
        } else if (avatarState.accessory === 'headset') {
            svg.appendChild(createSvgNode('path', {
                d: 'M30 42a18 18 0 0 1 36 0', stroke: avatarState.color, 'stroke-width': '2.4'
            }));
            svg.appendChild(createSvgNode('rect', { x: '27', y: '37', width: '5', height: '11', rx: '2', fill: avatarState.color }));
            svg.appendChild(createSvgNode('rect', { x: '64', y: '37', width: '5', height: '11', rx: '2', fill: avatarState.color }));
        } else {
            svg.appendChild(createSvgNode('circle', { cx: '42', cy: '40', r: '2', fill: '#e2e8f0' }));
            svg.appendChild(createSvgNode('circle', { cx: '54', cy: '40', r: '2', fill: '#e2e8f0' }));
        }

        svgHost.appendChild(svg);
    }

    function syncPreviewMeta() {
        namePreview.textContent = aliasInput.value.trim() || 'Operador Grimorio';
        const orgText = orgInput.value.trim() || 'NENGEBIT:TELECOM';
        metaPreview.textContent = `${roleSelect.value} · ${orgText}`;
    }

    function renderAvatarControls() {
        clearNode(styleHost);
        AVATAR_STYLES.forEach((st) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `filter-pill${avatarState.style === st.id ? ' is-active' : ''}`;
            btn.textContent = st.label;
            btn.addEventListener('click', () => {
                avatarState.style = st.id;
                renderAvatarControls();
                drawAvatarSvg();
            });
            styleHost.appendChild(btn);
        });

        clearNode(colorHost);
        AVATAR_COLORS.forEach((c) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `swatch-btn${avatarState.color === c.hex ? ' is-active' : ''}`;
            btn.style.backgroundColor = c.hex;
            btn.setAttribute('aria-label', `Color ${c.label}`);
            btn.addEventListener('click', () => {
                avatarState.color = c.hex;
                renderAvatarControls();
                drawAvatarSvg();
            });
            colorHost.appendChild(btn);
        });

        clearNode(accHost);
        AVATAR_ACCESSORIES.forEach((acc) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `filter-pill${avatarState.accessory === acc.id ? ' is-active' : ''}`;
            btn.textContent = acc.label;
            btn.addEventListener('click', () => {
                avatarState.accessory = acc.id;
                renderAvatarControls();
                drawAvatarSvg();
            });
            accHost.appendChild(btn);
        });
    }

    randomBtn.addEventListener('click', () => {
        avatarState.style = AVATAR_STYLES[Math.floor(Math.random() * AVATAR_STYLES.length)].id;
        avatarState.color = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)].hex;
        avatarState.accessory = AVATAR_ACCESSORIES[Math.floor(Math.random() * AVATAR_ACCESSORIES.length)].id;
        renderAvatarControls();
        drawAvatarSvg();
    });

    [aliasInput, orgInput, roleSelect].forEach((input) => {
        input.addEventListener('input', syncPreviewMeta);
    });

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const alias = aliasInput.value.trim();
        const email = emailInput.value.trim();
        const org = orgInput.value.trim();

        feedback.hidden = false;
        if (alias.length < 2) {
            feedback.className = 'form-feedback is-error';
            feedback.textContent = 'Ingresa un nombre o alias válido (mínimo 2 caracteres).';
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            feedback.className = 'form-feedback is-error';
            feedback.textContent = 'Ingresa un formato de correo de referencia válido.';
            return;
        }
        if (org.length < 2) {
            feedback.className = 'form-feedback is-error';
            feedback.textContent = 'Indica un laboratorio u organización de referencia.';
            return;
        }

        const checkedVendors = Array.from(form.querySelectorAll('input[name="vendors"]:checked')).map((el) => el.value);
        feedback.className = 'form-feedback';
        feedback.textContent = `Vista previa local generada para "${alias}" (${roleSelect.value} · ${org}). Entornos: ${checkedVendors.join(', ') || 'ninguno seleccionado'}. Sin envío ni registro en servidores.`;
        syncPreviewMeta();
    });

    form.addEventListener('reset', () => {
        window.setTimeout(() => {
            feedback.hidden = true;
            feedback.textContent = '';
            syncPreviewMeta();
        }, 0);
    });

    renderAvatarControls();
    drawAvatarSvg();
    syncPreviewMeta();
}

document.addEventListener('DOMContentLoaded', () => {
    initPointerSpotlight();
    initHeaderNavigation();
    initScrollReveal();
    initChannelsSection();
    initAuditConsole();
    initProfileStudio();
});
