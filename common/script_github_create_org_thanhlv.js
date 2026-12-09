// ==UserScript==
// @name         GitHub Auto-fill Organization Form
// @namespace    http://tampermonkey.net/
// @version      1.10
// @description  Random Organization name / Username (không ký tự đặc biệt + giây thứ N trong ngày), tự điền Email @thanhlv.com cho trang tạo Organization và tự điền Email, Password, Username cho trang Signup (chọn My personal account và đồng ý Terms of Service trên trang tạo Organization)
// @match        https://github.com/account/organizations/new*
// @match        https://github.com/signup*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const CONFIG = {
        emailDomain: 'thanhlv.com',
        // Cấu hình mật khẩu tự điền cho trang https://github.com/signup (để rỗng '' nếu không muốn tự điền)
        // GitHub yêu cầu >= 15 ký tự hoặc >= 8 ký tự có chữ thường và số
        password: 'jEgs8DggajgaJrmh',
        // Chỉ dùng chữ thường và số, không ký tự đặc biệt
        adjectives: [
            'swift', 'bright', 'nova', 'hyper', 'cloud', 'pixel', 'lunar', 'solar',
            'alpha', 'prime', 'next', 'clear', 'smart', 'rapid', 'zenith', 'apex',
            'nordic', 'vibe', 'core', 'metro', 'solid', 'agile', 'cobalt', 'amber',
            'aero', 'astral', 'atomic', 'aura', 'azure', 'bold', 'brave', 'breezy',
            'calm', 'cedar', 'crisp', 'cyber', 'delta', 'deep', 'echo', 'edge',
            'elite', 'ember', 'epic', 'flash', 'fluent', 'fresh', 'frost', 'fusion',
            'gamma', 'glide', 'gold', 'grand', 'halo', 'indigo', 'ion', 'ivory',
            'jade', 'keen', 'kinetic', 'light', 'lucid', 'maple', 'meta', 'mint',
            'modern', 'neon', 'noble', 'omni', 'onyx', 'optic', 'peak', 'polar',
            'prism', 'quantum',
            'active', 'adept', 'alpine', 'ample', 'arctic', 'arid', 'aspen', 'avid',
            'basic', 'berry', 'beta', 'binary', 'birch', 'bliss', 'blue', 'brass',
            'brisk', 'broad', 'bronze', 'candid', 'carbon', 'celest', 'chrome', 'civic',
            'clean', 'clever', 'coastal', 'comet', 'coral', 'cosmic', 'cozy', 'crimson',
            'crystal', 'cyan', 'daring', 'dawn', 'dense', 'deft', 'direct', 'divine',
            'dusk', 'dynamic', 'eager', 'early', 'earth', 'east', 'easy', 'electric',
            'emerald', 'equal', 'ether', 'even', 'exact', 'fable', 'fair', 'fast',
            'fertile', 'fierce', 'fine', 'firm', 'first', 'flare', 'flint', 'floral',
            'focal', 'fond', 'forest', 'free', 'full', 'future', 'gentle', 'giant',
            'glacial', 'gleam', 'global', 'gloss', 'glow', 'good', 'grace', 'granite',
            'green', 'halcyon', 'happy', 'hardy', 'hazel', 'helium', 'heroic', 'high',
            'hollow', 'honest', 'humble', 'iconic', 'ideal', 'ignite', 'infinite', 'inner',
            'instant', 'iron', 'jasper', 'jolly', 'jovial', 'just', 'kappa', 'kind',
            'lambda', 'laser', 'lively', 'local', 'lofty', 'loyal', 'lucky', 'lush',
            'magic', 'magma', 'major', 'marine', 'mega', 'mellow', 'merry', 'micro',
            'mighty', 'mild', 'misty', 'mobile', 'modal', 'mono', 'mossy', 'mutual',
            'mystic', 'native', 'neat', 'neural', 'nimble', 'nitro', 'north', 'novel',
            'ocean', 'ochre', 'olive', 'omega', 'open', 'opal', 'orange', 'outer',
            'pacific', 'pastel', 'pearl', 'plush', 'pure', 'quartz', 'quiet',
        ],
        nouns: [
            'labs', 'studio', 'works', 'forge', 'stack', 'pulse', 'hub', 'cloud',
            'craft', 'logic', 'wave', 'spark', 'flow', 'grid', 'nest', 'vault',
            'bridge', 'nexus', 'orbit', 'shift', 'scale', 'box', 'byte', 'team',
            'anchor', 'arc', 'arena', 'array', 'atlas', 'axis', 'base', 'beacon',
            'beam', 'bench', 'bit', 'block', 'bloom', 'board', 'bolt', 'camp',
            'canvas', 'capsule', 'cast', 'chain', 'circuit', 'clan', 'code', 'compass',
            'crest', 'crew', 'cube', 'dock', 'dome', 'drive', 'engine', 'field',
            'fleet', 'foundry', 'frame', 'gate', 'gear', 'guild', 'harbor', 'hive',
            'house', 'launch', 'layer', 'league', 'lens', 'link', 'loom', 'matrix',
            'mesh', 'node',
            'academy', 'agency', 'agent', 'ally', 'arch', 'archive', 'aspect', 'asset',
            'atom', 'badge', 'band', 'bank', 'barn', 'basin', 'batch', 'bay',
            'belt', 'blade', 'blend', 'bond', 'book', 'boost', 'booth', 'bound',
            'branch', 'brand', 'breeze', 'brick', 'brook', 'build', 'bundle', 'bunker',
            'cabin', 'cable', 'cache', 'cairn', 'canal', 'canopy', 'canyon', 'cape',
            'card', 'cargo', 'cart', 'castle', 'cell', 'center', 'chamber', 'channel',
            'chart', 'chime', 'chip', 'chord', 'circle', 'citadel', 'city', 'cliff',
            'club', 'cluster', 'coach', 'coast', 'coil', 'colony', 'column', 'commons',
            'conduit', 'console', 'coop', 'corner', 'corps', 'cortex', 'cove', 'cradle',
            'crane', 'crater', 'creek', 'crown', 'crux', 'crypt', 'current', 'curve',
            'cycle', 'data', 'deck', 'den', 'depot', 'desk', 'device', 'dial',
            'digit', 'diode', 'disc', 'domain', 'door', 'dot', 'draft', 'drift',
            'drone', 'drop', 'drum', 'dune', 'dynamo', 'easel', 'eddy', 'element',
            'emblem', 'empire', 'enclave', 'epoch', 'estate', 'fabric', 'facet', 'factor',
            'factory', 'falcon', 'farm', 'feather', 'ferry', 'fiber', 'filter', 'finch',
            'fjord', 'flame', 'flank', 'flask', 'flight', 'flock', 'floor', 'flux',
            'focus', 'fold', 'folio', 'font', 'force', 'fort', 'forum', 'fountain',
            'fractal', 'front', 'fuel', 'funnel', 'galaxy', 'gallery', 'garden', 'gauge',
            'gem', 'genesis', 'glade', 'globe', 'grove', 'horizon', 'index',
        ],
    };

    function getSecondOfDay() {
        const now = new Date();
        const seconds =
            now.getHours() * 3600 +
            now.getMinutes() * 60 +
            now.getSeconds();
        return String(seconds);
    }

    function sanitizeAlphanumeric(str) {
        return (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    }

    function generateAccountData() {
        const adj = sanitizeAlphanumeric(
            CONFIG.adjectives[Math.floor(Math.random() * CONFIG.adjectives.length)]
        );
        const noun = sanitizeAlphanumeric(
            CONFIG.nouns[Math.floor(Math.random() * CONFIG.nouns.length)]
        );
        const name = `${adj}${noun}${getSecondOfDay()}`;
        const email = `${name}@${CONFIG.emailDomain}`;
        return { name, email };
    }

    let accountData = generateAccountData();
    let lastPathname = window.location.pathname;

    function setNativeValue(element, value) {
        if (!element || !value) return false;
        if (element.value === value) return true;

        const valueSetter = Object.getOwnPropertyDescriptor(element, 'value')?.set;
        const prototype = Object.getPrototypeOf(element);
        const prototypeValueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;

        if (prototypeValueSetter && valueSetter !== prototypeValueSetter) {
            prototypeValueSetter.call(element, value);
        } else if (valueSetter) {
            valueSetter.call(element, value);
        } else {
            element.value = value;
        }

        const inputEvent =
            typeof InputEvent === 'function'
                ? new InputEvent('input', {
                      bubbles: true,
                      composed: true,
                      data: value,
                      inputType: 'insertText',
                  })
                : new Event('input', { bubbles: true, composed: true });

        element.dispatchEvent(inputEvent);
        element.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        element.dispatchEvent(new Event('blur', { bubbles: true }));
        return true;
    }

    function attachUserEditGuard(element) {
        if (!element || element.dataset.autoFillGuardAttached === 'true') return;
        element.dataset.autoFillGuardAttached = 'true';
        element.addEventListener('input', (event) => {
            if (event.isTrusted) {
                element.dataset.userEdited = 'true';
            }
        });
    }

    function fillInputIfEmpty(element, value) {
        if (!element || !value) return false;
        attachUserEditGuard(element);
        if (element.dataset.userEdited === 'true' || element.value) {
            return false;
        }
        return setNativeValue(element, value);
    }

    function isUsableInput(el, disallowedTypes = ['hidden']) {
        if (!el || el.disabled || el.readOnly) return false;
        if (disallowedTypes.includes(el.type)) return false;
        if (el.hidden || el.closest('[hidden]')) return false;
        return true;
    }

    function getInputContextText(input) {
        const parts = [];
        const root = input.getRootNode?.() || document;

        const aria = input.getAttribute('aria-label');
        if (aria) parts.push(aria);

        const placeholder = input.getAttribute('placeholder');
        if (placeholder) parts.push(placeholder);

        if (input.id && root.querySelector) {
            const forLabel = root.querySelector(`label[for="${CSS.escape(input.id)}"]`);
            if (forLabel?.textContent) parts.push(forLabel.textContent);
        }

        const closestLabel = input.closest('label');
        if (closestLabel?.textContent) parts.push(closestLabel.textContent);

        const labelledBy = input.getAttribute('aria-labelledby');
        if (labelledBy && root.querySelector) {
            for (const refId of labelledBy.split(/\s+/)) {
                if (!refId) continue;
                const refEl = root.querySelector(`#${CSS.escape(refId)}`);
                if (refEl?.textContent) parts.push(refEl.textContent);
            }
        }

        return parts.join(' ').replace(/\s+/g, ' ').trim().toLowerCase();
    }

    function queryAllDeep(selector, root = document) {
        const results = [];
        const walk = (node) => {
            if (!node) return;
            if (node.querySelectorAll) {
                results.push(...node.querySelectorAll(selector));
            }
            const elements = node.querySelectorAll ? node.querySelectorAll('*') : [];
            for (const el of elements) {
                if (el.shadowRoot) {
                    walk(el.shadowRoot);
                }
            }
        };
        walk(root);
        return results;
    }

    function findOrgInput() {
        const selectors = [
            'input[name="organization[login]"]',
            'input[name*="login"]',
            'input[name*="org"]',
            'input[id*="organization"]',
            'input[id*="org"]',
        ];

        for (const sel of selectors) {
            const found = queryAllDeep(sel).find(
                (el) => el.type !== 'hidden' && el.type !== 'email'
            );
            if (found) return found;
        }

        const inputs = queryAllDeep('input').filter(
            (el) => !['hidden', 'email', 'password', 'submit', 'checkbox', 'radio'].includes(el.type)
        );

        for (const input of inputs) {
            const aria = (input.getAttribute('aria-label') || '').toLowerCase();
            const placeholder = (input.getAttribute('placeholder') || '').toLowerCase();
            if (
                aria.includes('organization') ||
                aria.includes('account name') ||
                placeholder.includes('organization')
            ) {
                return input;
            }

            if (input.id) {
                const label = document.querySelector(`label[for="${CSS.escape(input.id)}"]`);
                const labelText = (label?.textContent || '').toLowerCase();
                if (labelText.includes('organization') || labelText.includes('account name')) {
                    return input;
                }
            }
        }

        return inputs[0] || null;
    }

    function findEmailInput() {
        const selectors = [
            'input[name="organization[billing_email]"]',
            'input[name="organization[profile_email]"]',
            'input[type="email"]',
            'input[name*="email"]',
        ];

        for (const sel of selectors) {
            const found = queryAllDeep(sel).find((el) => el.type !== 'hidden');
            if (found) return found;
        }
        return null;
    }

    function selectPersonalAccount() {
        const radios = queryAllDeep('input[type="radio"]');
        for (const radio of radios) {
            if (radio.checked) continue;

            const val = (radio.value || '').toLowerCase();
            const label = radio.id
                ? document.querySelector(`label[for="${CSS.escape(radio.id)}"]`)
                : radio.closest('label');
            const labelText = (label?.textContent || '').toLowerCase();

            if (
                val.includes('personal') ||
                val === 'user' ||
                labelText.includes('my personal account')
            ) {
                radio.click();
                return;
            }
        }

        const selects = queryAllDeep('select');
        for (const select of selects) {
            const targetOption = Array.from(select.options).find((opt) =>
                (opt.textContent || '').toLowerCase().includes('my personal account')
            );
            if (targetOption && select.value !== targetOption.value) {
                setNativeValue(select, targetOption.value);
                return;
            }
        }

        const candidates = queryAllDeep('label, button, [role="radio"], [role="option"]');
        for (const el of candidates) {
            const text = (el.textContent || '').trim().toLowerCase();
            if (text.includes('my personal account')) {
                const isChecked =
                    el.getAttribute('aria-checked') === 'true' ||
                    el.getAttribute('aria-selected') === 'true' ||
                    el.querySelector('input[type="radio"]')?.checked;

                if (!isChecked) {
                    el.click();
                }
                return;
            }
        }
    }

    function getCheckboxContextText(checkbox) {
        const parts = [];
        const root = checkbox.getRootNode?.() || document;

        if (checkbox.id && root.querySelector) {
            const forLabel = root.querySelector(`label[for="${CSS.escape(checkbox.id)}"]`);
            if (forLabel?.textContent) parts.push(forLabel.textContent);
        }

        const closestLabel = checkbox.closest('label');
        if (closestLabel?.textContent) parts.push(closestLabel.textContent);

        const labelledBy = checkbox.getAttribute('aria-labelledby');
        if (labelledBy && root.querySelector) {
            for (const refId of labelledBy.split(/\s+/)) {
                if (!refId) continue;
                const refEl = root.querySelector(`#${CSS.escape(refId)}`);
                if (refEl?.textContent) parts.push(refEl.textContent);
            }
        }

        const ariaLabel = checkbox.getAttribute('aria-label');
        if (ariaLabel) parts.push(ariaLabel);

        const wrapper = checkbox.closest('.form-checkbox, .FormControl-checkbox-wrap, .checkbox, p, li, div');
        if (wrapper && wrapper.querySelectorAll('input[type="checkbox"]').length === 1 && wrapper.textContent) {
            parts.push(wrapper.textContent);
        }

        return parts.join(' ').replace(/\s+/g, ' ').trim().toLowerCase();
    }

    function isTermsOfServiceText(text) {
        return (
            text.includes('i hereby accept the terms of service') ||
            (text.includes('terms of service') &&
                (text.includes('privacy statement') ||
                    text.includes('hereby accept') ||
                    text.includes('accept') ||
                    text.includes('agree')))
        );
    }

    function acceptTermsOfService() {
        const checkboxes = queryAllDeep('input[type="checkbox"]');
        for (const checkbox of checkboxes) {
            if (checkbox.disabled) continue;

            const name = (checkbox.name || '').toLowerCase();
            const id = (checkbox.id || '').toLowerCase();
            const text = getCheckboxContextText(checkbox);

            const isTermsCheckbox =
                isTermsOfServiceText(text) ||
                name.includes('terms_of_service') ||
                name.includes('terms') ||
                id.includes('terms_of_service') ||
                id.includes('terms');

            if (!isTermsCheckbox) continue;

            if (checkbox.checked || checkbox.dataset.autoAccepted === 'true') {
                return;
            }

            checkbox.dataset.autoAccepted = 'true';
            checkbox.click();

            if (!checkbox.checked) {
                const checkedSetter = Object.getOwnPropertyDescriptor(
                    HTMLInputElement.prototype,
                    'checked'
                )?.set;
                if (checkedSetter) {
                    checkedSetter.call(checkbox, true);
                } else {
                    checkbox.checked = true;
                }
                checkbox.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
                checkbox.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
            }
            return;
        }

        const ariaCheckboxes = queryAllDeep('[role="checkbox"]');
        for (const el of ariaCheckboxes) {
            if (el.getAttribute('aria-disabled') === 'true') continue;

            const text = `${el.getAttribute('aria-label') || ''} ${el.textContent || ''}`
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase();

            if (!isTermsOfServiceText(text)) continue;

            if (el.getAttribute('aria-checked') === 'true' || el.dataset.autoAccepted === 'true') {
                return;
            }

            el.dataset.autoAccepted = 'true';
            el.click();
            return;
        }
    }

    function findSignupEmailInput() {
        const selectors = [
            'input#email',
            'input[name="user[email]"]',
            'input[name="email"]',
            'input[autocomplete="email"]',
            'input[type="email"]',
            'input[name*="email"]',
        ];
        const disallowedTypes = ['hidden', 'password', 'submit', 'checkbox', 'radio'];

        for (const sel of selectors) {
            const found = queryAllDeep(sel).find((el) => isUsableInput(el, disallowedTypes));
            if (found) return found;
        }

        const inputs = queryAllDeep('input').filter((el) => isUsableInput(el, disallowedTypes));
        for (const input of inputs) {
            if (getInputContextText(input).includes('email')) {
                return input;
            }
        }

        return null;
    }

    function findSignupUsernameInput(excludeEl = null) {
        const selectors = [
            'input#login',
            'input[name="user[login]"]',
            'input[name="login"]',
            'input[name="username"]',
            'input[autocomplete="username"]',
            'input[id*="login"]',
            'input[id*="username"]',
            'input[name*="login"]',
            'input[name*="username"]',
        ];
        const disallowedTypes = ['hidden', 'email', 'password', 'submit', 'checkbox', 'radio'];

        for (const sel of selectors) {
            const found = queryAllDeep(sel).find(
                (el) => el !== excludeEl && isUsableInput(el, disallowedTypes)
            );
            if (found) return found;
        }

        const inputs = queryAllDeep('input').filter(
            (el) => el !== excludeEl && isUsableInput(el, disallowedTypes)
        );
        for (const input of inputs) {
            if (getInputContextText(input).includes('username')) {
                return input;
            }
        }

        return null;
    }

    function findSignupPasswordInput(excludeEls = []) {
        const selectors = [
            'input#password',
            'input[name="user[password]"]',
            'input[name="password"]',
            'input[autocomplete="new-password"]',
            'input[type="password"]',
            'input[id*="password"]',
            'input[name*="password"]',
        ];
        const disallowedTypes = ['hidden', 'email', 'submit', 'checkbox', 'radio'];

        for (const sel of selectors) {
            const found = queryAllDeep(sel).find(
                (el) => !excludeEls.includes(el) && isUsableInput(el, disallowedTypes)
            );
            if (found) return found;
        }

        const inputs = queryAllDeep('input').filter(
            (el) => !excludeEls.includes(el) && isUsableInput(el, disallowedTypes)
        );
        for (const input of inputs) {
            if (getInputContextText(input).includes('password')) {
                return input;
            }
        }

        return null;
    }

    function isOrgPage(pathname = window.location.pathname) {
        return pathname.startsWith('/account/organizations/new');
    }

    function isSignupPage(pathname = window.location.pathname) {
        return /^\/signup(?:\/|$)/.test(pathname);
    }

    function fillOrgForm() {
        const orgInput = findOrgInput();
        const emailInput = findEmailInput();

        fillInputIfEmpty(orgInput, accountData.name);
        fillInputIfEmpty(emailInput, accountData.email);
        selectPersonalAccount();
        acceptTermsOfService();
    }

    function fillSignupForm() {
        const emailInput = findSignupEmailInput();
        const usernameInput = findSignupUsernameInput(emailInput);
        const passwordInput = findSignupPasswordInput([emailInput, usernameInput]);

        fillInputIfEmpty(emailInput, accountData.email);
        fillInputIfEmpty(usernameInput, accountData.name);
        if (CONFIG.password) {
            fillInputIfEmpty(passwordInput, CONFIG.password);
        }
    }

    function fillCurrentPage() {
        const currentPathname = window.location.pathname;
        if (currentPathname !== lastPathname) {
            lastPathname = currentPathname;
            accountData = generateAccountData();
        }

        if (isOrgPage(currentPathname)) {
            fillOrgForm();
            return;
        }

        if (isSignupPage(currentPathname)) {
            fillSignupForm();
        }
    }

    fillCurrentPage();

    const observer = new MutationObserver(() => {
        fillCurrentPage();
    });

    if (document.body) {
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['hidden'],
        });
    }

    document.addEventListener('turbo:load', () => {
        lastPathname = window.location.pathname;
        accountData = generateAccountData();
        fillCurrentPage();
    });
})();