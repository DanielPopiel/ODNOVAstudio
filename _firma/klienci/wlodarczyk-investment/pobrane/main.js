import { $, setStatus, smoothScrollTo } from './utils.js';
import { initOffers } from './offers.js';
import { initAgents } from './agents.js';
import { initAdmin } from './admin.js';
import {
    deleteAgent,
    deleteOffer,
    listAgents,
    listOffers,
    upsertAgent,
    upsertOffer,
} from './firestoreData.js';
import { firestoreDb } from './firebase.js';

// Debug mode: only log in development
const DEBUG =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

if (DEBUG && firestoreDb) {
    console.log('[firebase] Firestore initialized');
}

function initYear() {
    const y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
}

function initScrollButtons() {
    document.addEventListener('click', (e) => {
        const t = e.target;
        if (!(t instanceof HTMLElement)) return;

        const sel = t.dataset.scroll;
        if (!sel) return;

        e.preventDefault();
        smoothScrollTo(sel);

        const prefill = t.dataset.prefill;
        const prefillMap = {
            photography: 'Zapytanie o: fotografia premium',
            sales: 'Zapytanie o: sprzedaż nieruchomości',
            buying: 'Zapytanie o: zakup nieruchomości',
            renting: 'Zapytanie o: najem nieruchomości',
            'new-development': 'Zapytanie o: rynek pierwotny',
            'investment-buyout': 'Zapytanie o: skup nieruchomości i rozwiązania inwestycyjne',
            homestaging: 'Zapytanie o: profesjonalny home staging',
            '3d-scans': 'Zapytanie o: skany 3D LiDAR / wirtualny spacer',
            drone: 'Zapytanie o: ujęcia z drona',
            renovation: 'Zapytanie o: wykończenia i remonty',
        };
        if (prefill && prefillMap[prefill]) {
            const form = $('#contact-form');
            const msg = form?.querySelector('textarea[name="message"]');
            if (msg) msg.value = prefillMap[prefill];
        }
    });

    const backToTop = $('#back-to-top');
    backToTop?.addEventListener('click', () => smoothScrollTo('#top'));

    window.addEventListener('scroll', () => {
        const show = window.scrollY > 700;
        if (backToTop) backToTop.hidden = !show;
    });
}

function initHeaderHideShow() {
    const header = $('.site-header');
    if (!header) return;
    let last = window.scrollY;

    window.addEventListener(
        'scroll',
        () => {
            const y = window.scrollY;
            const goingDown = y > last;
            header.classList.toggle('is-hidden', goingDown && y > 120);
            last = y;
        },
        { passive: true },
    );
}

// Keep track of the observer so we can reuse it
let revealObserver = null;

function initReveal() {
    // Create observer if it doesn't exist
    if (!revealObserver) {
        revealObserver = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-visible');
                        revealObserver.unobserve(e.target);
                    }
                }
            },
            { threshold: 0.12, rootMargin: '50px' },
        );
    }

    // Observe all reveal elements that aren't already visible
    const els = Array.from(
        document.querySelectorAll('.reveal:not(.is-visible)'),
    );
    els.forEach((el) => {
        // Check if element is already in viewport
        const rect = el.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        if (isInViewport) {
            // Immediately make visible if already in viewport
            el.classList.add('is-visible');
        } else {
            // Otherwise observe for when it scrolls into view
            revealObserver.observe(el);
        }
    });
}

function initForms() {
    const wire = (formSel, statusSel) => {
        const form = $(formSel);
        const status = $(statusSel);
        if (!form || !status) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const fd = new FormData(form);
            const name = String(fd.get('name') || '').trim();
            const email = String(fd.get('email') || '').trim();
            const phone = String(fd.get('phone') || '').trim();
            const message = String(fd.get('message') || '').trim();

            if (!name || !email || !message) {
                setStatus(status, 'Uzupełnij wymagane pola.', 'error');
                return;
            }

            // Build email body with form data
            let body = `Imię i nazwisko: ${name}\n`;
            body += `Email: ${email}\n`;
            if (phone) body += `Telefon: ${phone}\n`;
            body += `\nWiadomość:\n${message}`;

            // Create mailto link - replace with your actual email address
            const mailtoLink = `mailto:biuro-nieruchomosci@wlodarczyk-investment.pl?subject=${encodeURIComponent('Zapytanie ze strony WWW')}&body=${encodeURIComponent(body)}`;

            // Open email client
            window.location.href = mailtoLink;

            if (DEBUG) {
                console.log('Contact submit - opening email client', {
                    name,
                    email,
                    phone,
                    message,
                });
            }

            setStatus(status, 'Otwieranie aplikacji email...');
            setTimeout(() => {
                form.reset();
                setStatus(status, '');
            }, 2000);
        });
    };

    wire('#contact-form', '#contact-status');
}

function buildNextOfferId(offers) {
    const year = new Date().getFullYear();
    const prefix = `WI-${year}-`;

    const usedNumbers = new Set(
        (offers || [])
            .map((o) => String(o?.id || '').trim())
            .filter((id) => id.startsWith(prefix))
            .map((id) => Number(id.slice(prefix.length)))
            .filter((n) => Number.isInteger(n) && n > 0),
    );

    let next = 1;
    while (usedNumbers.has(next)) {
        next += 1;
    }

    return `${prefix}${String(next).padStart(4, '0')}`;
}

// Ensure DOM is ready before initialization
let offers, agents, admin;

function init() {
    console.log('[main] Starting initialization...');
    console.log('[main] DOM ready state:', document.readyState);
    console.log('[main] Looking for #offers-grid:', !!$('#offers-grid'));
    console.log('[main] Looking for #agents-grid:', !!$('#agents-grid'));

    initYear();
    initScrollButtons();
    initHeaderHideShow();
    initReveal();
    initForms();

    console.log('[main] Initializing admin...');
    admin = initAdmin({
        onDataChanged: () => {
            offers?.rerender?.();
            agents?.rerender?.();
            admin?.syncAdminVisibility?.();
            // Re-initialize reveal for newly visible admin panels
            initReveal();
        },
    });
    console.log('[main] Admin initialized:', !!admin);

    console.log('[main] Initializing offers...');
    offers = initOffers({
        getAdminState: admin.getAdminState,
        loadOffers: listOffers,
        onAdminAddOffer: () => {
            (async () => {
                const existing = (await listOffers()) || [];
                const nextId = buildNextOfferId(existing);

                admin.openOfferEditor(
                    {
                        id: nextId,
                        title: '',
                        city: '',
                        district: '',
                        type: '',
                        transaction: '',
                        status: 'draft',
                        priceThs: '',
                        area: '',
                        rooms: '',
                        description: '',
                        image: '',
                        images: [],
                    },
                    async (next) => {
                        await upsertOffer(next);
                        await offers?.rerender?.();
                        initReveal();
                    },
                );
            })().catch((err) => {
                console.error('[offers] Failed to initialize new offer form:', err);
            });
        },
        onAdminEditOffer: (offer) => {
            admin.openOfferEditor(offer, async (next) => {
                await upsertOffer(next, offer.id);
                await offers?.rerender?.();
                initReveal();
            });
        },
        onAdminRemoveOffer: async (offer) => {
            await deleteOffer(offer.id);
            await offers?.rerender?.();
            initReveal();
        },
    });

    console.log('[main] Offers initialized:', !!offers);

    console.log('[main] Initializing agents...');
    agents = initAgents({
        getAdminState: admin.getAdminState,
        loadAgents: listAgents,
        onAdminAddAgent: () => {
            admin.openAgentEditor(
                {
                    name: '',
                    role: '',
                    phone: '',
                    email: '',
                    photo: '',
                    description: '',
                },
                async (next) => {
                    await upsertAgent(next);
                    await agents?.rerender?.();
                    initReveal();
                },
            );
        },
        onAdminEditAgent: (agent) => {
            admin.openAgentEditor(agent, async (next) => {
                await upsertAgent(next, agent.name);
                await agents?.rerender?.();
                initReveal();
            });
        },
        onAdminRemoveAgent: async (agent) => {
            await deleteAgent(agent.name);
            await agents?.rerender?.();
            initReveal();
        },
    });
    console.log('[main] Agents initialized:', !!agents);

    // Re-run reveal observer to catch dynamically created cards
    console.log('[main] Re-initializing reveal observer for new cards...');
    initReveal();

    // Ensure initial admin state toggles UI properly
    admin.syncAdminVisibility();

    // Verify initialization
    if (!offers) {
        console.error('[main] Failed to initialize offers');
    } else {
        console.log('[main] Offers initialized successfully');
    }
    if (!agents) {
        console.error('[main] Failed to initialize agents');
    } else {
        console.log('[main] Agents initialized successfully');
    }

    // Export for debugging and admin access
    window.__app = { admin, offers, agents };
    window.__initReveal = initReveal; // Make accessible to admin.js
    if (DEBUG)
        console.log(
            '[main] Initialization complete. Check window.__app for details.',
        );
}

// ES modules are deferred, but ensure DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
