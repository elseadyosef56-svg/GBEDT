const fs = require('fs');
const { JSDOM } = require('jsdom');

(async function main(){
    try {
        const html = fs.readFileSync('index.html','utf8');
        const js = fs.readFileSync('app.js','utf8');

        const dom = new JSDOM(html, { url: 'http://localhost:8000/', runScripts: 'outside-only', resources: 'usable' });
        const { window } = dom;
        // provide minimal stubs for browser APIs used by app.js
        window.Notification = window.Notification || function(){};
        window.Notification.permission = window.Notification.permission || 'default';
        window.Notification.requestPermission = window.Notification.requestPermission || (() => Promise.resolve('default'));
        window.navigator.serviceWorker = window.navigator.serviceWorker || { register: () => Promise.resolve(), getRegistration: () => Promise.resolve(null) };

        // execute app.js in window context
        window.eval(fs.readFileSync('app.js','utf8'));

        // simulate DOMContentLoaded
        window.document.dispatchEvent(new window.Event('DOMContentLoaded'));

        // small timeout to allow attach handlers
        await new Promise(r => setTimeout(r, 300));

        const checks = [];
        const el = (id) => window.document.getElementById(id);

        checks.push({ name: 'installBadge exists', ok: !!el('installBadge') });
        checks.push({ name: 'profileBtn exists', ok: !!el('profileBtn') });
        checks.push({ name: 'app.js loaded', ok: typeof window.attachGlobalHandlers === 'function' });
        checks.push({ name: 'handlers attached flag', ok: !!window.GLOBAL_HANDLERS_ATTACHED });

        const boundInstall = el('installBadge') && el('installBadge').dataset.bound === '1';
        checks.push({ name: 'installBadge bound', ok: boundInstall });

        const profileBtn = el('profileBtn') && el('profileBtn').dataset.bound === '1';
        checks.push({ name: 'profileBtn bound', ok: profileBtn });

        const focusToggle = el('focusToggle') && el('focusToggle').dataset.bound === '1';
        checks.push({ name: 'focusToggle bound', ok: focusToggle });

        const filterBtn = window.document.querySelector('.filter-btn');
        checks.push({ name: 'filter buttons bound', ok: filterBtn && filterBtn.dataset.bound === '1' });

        const pb = window.checkBindings ? window.checkBindings() : ['no checkBindings'];

        console.log('=== Test results ===');
        checks.forEach(c => console.log(`${c.ok ? '✅' : '❌'} ${c.name}`));
        console.log('Binding problems (checkBindings):', pb.length ? pb : 'none');

        // try programmatically trigger a click on installBadge and profile
        try {
            if (el('installBadge')) el('installBadge').click();
            if (el('profileBtn')) el('profileBtn').click();
            console.log('Programmatic clicks executed (no exceptions)');
        } catch (err) {
            console.error('Error during programmatic clicks', err);
        }

        // exit status
        const failed = checks.filter(c => !c.ok).length;
        process.exit(failed);
    } catch (err) {
        console.error('Test error', err);
        process.exit(2);
    }
})();