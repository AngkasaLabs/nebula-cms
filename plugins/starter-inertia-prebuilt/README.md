# Starter Inertia Prebuilt

Official built-in starter plugin for NebulaCMS that demonstrates the pattern for prebuilt Inertia-based admin plugins.

## Purpose

This plugin is created as a reference for plugin authors who want to:
- add React/Inertia admin pages,
- maintain compatibility with shared hosting environments,
- distribute plugin ZIP files that include their own pre-built `dist/` directory.

## Minimum Structure

Keep the page components and registration entry under `resources/js/`, the Vite configuration at the plugin root, and the generated manifest and assets under `dist/`.

## Nebula UI v1

Build from the CMS root with `node node_modules/vite/bin/vite.js build --config plugins/starter-inertia-prebuilt/vite.prebuilt.config.ts`. Copy the starter Vite aliases when creating a plugin. In an external TypeScript project, map `@nebula/ui` to the CMS file `resources/js/plugin-runtime/ui-shim.ts` and include the CMS type declarations.

```tsx
import { AdminLayout, PageHeader, Button } from '@nebula/ui';

export default function Orders({ refresh }: { refresh: () => void }) {
    return (
        <AdminLayout>
            <div className="admin-page">
                <PageHeader title="Orders" actions={<Button onClick={refresh}>Refresh</Button>} />
            </div>
        </AdminLayout>
    );
}
```

The alias reads components from `window.NebulaCMS.ui.v1` at runtime. Deploy the updated core before installing a v1 build. Older plugins can still register pages. To migrate a plugin, replace direct core imports, adopt the starter aliases, rebuild once and distribute the complete dist directory. Ship plugin-specific styles with the plugin.

The public exports are listed in `resources/js/plugin-runtime/ui-v1.ts`. DataTable is the responsive Table primitive and accepts TableHeader, TableBody, TableRow and TableCell children. Keep existing v1 exports compatible. Introduce breaking changes under a new version alongside v1.
