import { Modals } from './modals.js';
import { $, smoothScrollTo } from './utils.js';

// Debug mode: only log in development
const DEBUG =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

function createAddAgentCard(onAdminAddAgent) {
    const card = document.createElement('article');
    card.className = 'card reveal';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card-btn';
    button.setAttribute('aria-label', 'Dodaj agenta');

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = 'Dodaj agenta';

    const line = document.createElement('div');
    line.className = 'card-line';
    line.textContent = 'Nowy profil zostanie zapisany w Firebase.';

    body.append(title, line);
    button.appendChild(body);
    button.addEventListener('click', () => onAdminAddAgent?.());
    card.appendChild(button);

    return card;
}

function createAgentCard(agent, { isAdmin, onAdminEdit, onAdminRemove }) {
    const card = document.createElement('article');
    card.className = 'card reveal';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'card-btn';
    btn.setAttribute('aria-label', `Otwórz profil ${agent.name}`);

    const imageWrap = document.createElement('div');
    imageWrap.className = 'image-wrap skeleton';

    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = agent.name;
    img.addEventListener('load', () => imageWrap.classList.remove('skeleton'));
    img.src = agent.photo || '';

    imageWrap.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const h = document.createElement('h3');
    h.className = 'card-title';
    h.textContent = agent.name;

    const line = document.createElement('div');
    line.className = 'card-line';
    line.textContent = agent.role;

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const mini = document.createElement('div');
    mini.className = 'mini-actions';

    const tel = document.createElement('a');
    tel.className = 'btn btn-outline';
    tel.href = `tel:${agent.phone}`;
    tel.textContent = 'Tel';

    const mail = document.createElement('a');
    mail.className = 'btn btn-outline';
    mail.href = `mailto:${agent.email}`;
    mail.textContent = 'Email';

    mini.append(tel, mail);

    const adminMini = document.createElement('div');
    adminMini.className = 'mini-actions';

    if (isAdmin) {
        const edit = document.createElement('button');
        edit.type = 'button';
        edit.className = 'mini-btn';
        edit.setAttribute('aria-label', 'Edytuj');
        edit.textContent = '✎';
        edit.addEventListener('click', (e) => {
            e.stopPropagation();
            onAdminEdit?.(agent);
        });

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'mini-btn';
        del.setAttribute('aria-label', 'Usuń');
        del.textContent = '🗑';
        del.addEventListener('click', (e) => {
            e.stopPropagation();
            onAdminRemove?.(agent);
        });

        adminMini.append(edit, del);
    }

    actions.append(mini, adminMini);

    body.append(h, line, actions);
    btn.append(imageWrap, body);

    btn.addEventListener('click', () => {
        Modals.openAgent(agent, {
            onContact: (a) => {
                const form = $('#contact-form');
                if (!form) return;
                const msg = form.querySelector('textarea[name="message"]');
                const name = form.querySelector('input[name="name"]');
                // Clear form first, then fill message
                form.reset();
                if (msg) {
                    msg.value = `Wiadomość do agenta: ${a.name}`;
                }
                Modals.agent.close();
                smoothScrollTo('#contact');
                window.setTimeout(() => name?.focus(), 450);
            },
        });
    });

    card.appendChild(btn);
    return card;
}

export function initAgents({
    getAdminState,
    loadAgents,
    onAdminAddAgent,
    onAdminEditAgent,
    onAdminRemoveAgent,
} = {}) {
    if (DEBUG) console.log('[agents] initAgents called');
    const grid = $('#agents-grid');
    if (DEBUG) console.log('[agents] Grid element:', grid);
    if (!grid) {
        console.error('[agents] #agents-grid not found in DOM');
        if (DEBUG) {
            console.error(
                '[agents] Document ready state:',
                document.readyState,
            );
            console.error(
                '[agents] Available elements with "grid" class:',
                document.querySelectorAll('.grid').length,
            );
        }
        return;
    }
    if (DEBUG)
        console.log('[agents] Grid found, proceeding with initialization...');

    let allAgents = [];

    async function hydrateAgents() {
        try {
            allAgents = (await loadAgents?.()) || [];
        } catch (err) {
            console.error('[agents] Failed to load agents from Firebase:', err);
            allAgents = [];
        }
    }

    async function render() {
        if (DEBUG) console.log('[agents] render() called');
        const isAdmin = Boolean(getAdminState?.().active);
        await hydrateAgents();
        if (DEBUG) console.log('[agents] Total agents:', allAgents.length);

        grid.setAttribute('aria-busy', 'true');
        grid.innerHTML = '';

        if (isAdmin) {
            grid.appendChild(createAddAgentCard(onAdminAddAgent));
        }

        for (const a of allAgents) {
            grid.appendChild(
                createAgentCard(a, {
                    isAdmin,
                    onAdminEdit: onAdminEditAgent,
                    onAdminRemove: onAdminRemoveAgent,
                }),
            );
        }

        grid.setAttribute('aria-busy', 'false');

        // Cards are rendered asynchronously; run reveal after DOM update.
        requestAnimationFrame(() => {
            if (typeof window.__initReveal === 'function') {
                window.__initReveal();
                return;
            }

            // Fallback: ensure cards are not left invisible.
            grid.querySelectorAll('.reveal').forEach((el) => {
                el.classList.add('is-visible');
            });
        });

        if (DEBUG)
            console.log(
                '[agents] Render complete, cards added:',
                allAgents.length,
            );
    }

    if (DEBUG) console.log('[agents] Calling initial render...');
    render();
    return { rerender: render };
}
