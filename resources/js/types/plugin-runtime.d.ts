import type * as InertiaReact from '@inertiajs/react';
import type React from 'react';
import type * as ReactDOM from 'react-dom';
import type * as ReactJSXRuntime from 'react/jsx-runtime';

type PluginPageComponent = unknown;

declare global {
    interface Window {
        NebulaPlugins?: Record<string, PluginPageComponent>;
        NebulaCMS?: {
            ui?: { v1?: typeof import('@/plugin-runtime/ui-v1') };
            AdminLayout?: typeof import('@/layouts/app-layout').default;
            registerInertiaPage: (name: string, component: PluginPageComponent) => void;
            getInertiaPage: (name: string) => PluginPageComponent | undefined;
        };
        React?: typeof React;
        ReactDOM?: typeof ReactDOM;
        ReactJSXRuntime?: typeof ReactJSXRuntime;
        InertiaReact?: typeof InertiaReact;
    }
}

export {};
