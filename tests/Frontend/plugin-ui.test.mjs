import { buildSync } from 'esbuild';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

function bundle(entry) {
    return buildSync({
        entryPoints: [entry],
        platform: 'node',
        format: 'cjs',
        bundle: true,
        write: false,
        define: { 'process.env.NODE_ENV': '"production"' },
    }).outputFiles[0].text;
}

test('prebuilt plugins use the host UI and preserve existing pages', () => {
    const legacy = () => null;
    const browser = {
        history: {},
        navigator: { userAgent: 'Node' },
        location: { href: 'http://localhost/' },
        addEventListener() {},
        NebulaPlugins: { legacy },
    };
    const host = bundle('resources/js/plugin-runtime-host.ts');
    const shim = bundle('resources/js/plugin-runtime/ui-shim.ts');
    const loadUi = new Function('window', 'module', shim);
    assert.throws(() => loadUi({}, {}), /requires NebulaCMS UI v1/);
    new Function('window', 'module', 'require', host)(browser, {}, createRequire(import.meta.url));
    const runtime = browser.NebulaCMS;
    assert.equal(runtime.getInertiaPage('legacy'), legacy);
    assert.equal(runtime.AdminLayout, runtime.ui.v1.AdminLayout);
    const sdk = {};
    loadUi(browser, sdk);
    assert.deepEqual(Object.keys(sdk.exports).sort(), Object.keys(runtime.ui.v1).sort());
    for (const [name, component] of Object.entries(runtime.ui.v1)) {
        assert.ok(component, name);
        assert.equal(sdk.exports[name], component, name);
    }
    const dir = 'plugins/starter-inertia-prebuilt/dist/';
    const manifest = JSON.parse(readFileSync(dir + 'manifest.json', 'utf8'));
    const source = readFileSync(dir + manifest['resources/js/plugin-app.tsx'].file, 'utf8');
    assert.doesNotMatch(source, /sidebar-wrapper/);
    new Function('window', source)(browser);
    assert.equal(typeof runtime.getInertiaPage('Plugins/StarterInertiaPrebuilt/Admin/Index'), 'function');
});
