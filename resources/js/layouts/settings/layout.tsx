import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

const sidebarNavItems = [
    {
        title: 'General',
        href: route('admin.settings.general'),
    },
    {
        title: 'SEO',
        href: route('admin.settings.seo'),
    },
    {
        title: 'Email',
        href: route('admin.settings.email'),
    },
    {
        title: 'Backups',
        href: route('admin.settings.backups'),
    },
    {
        title: 'Profile',
        href: route('profile.edit'),
    },
    {
        title: 'Security',
        href: route('admin.settings.security'),
    },
    {
        title: 'Password',
        href: route('password.edit'),
    },
    {
        title: 'Appearance',
        href: route('appearance'),
    },
    {
        title: 'Update',
        href: route('admin.system.update'),
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const {
        url,
        props: { translations, updateAvailable },
    } = usePage<SharedData>();
    const current = url.split(/[?#]/)[0].replace(/\/$/, '');
    return (
        <div className="admin-page">
            <h1 className="admin-heading mb-7">{translations.common.settings}</h1>
            <nav aria-label={translations.common.settings} className="mb-8 flex flex-wrap gap-x-5 gap-y-2 border-b xl:gap-x-7">
                {sidebarNavItems.map((item) => {
                    const path = new URL(item.href, 'http://localhost').pathname.replace(/\/$/, '');
                    const active = current === path || (item.title === 'General' && current.endsWith('/settings'));
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            className="text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-primary flex items-center gap-2 border-b-2 border-transparent pb-3 text-sm font-medium"
                        >
                            {item.title}
                            {item.title === 'Update' && updateAvailable?.available && (
                                <span className="bg-primary size-2 rounded-full">
                                    <span className="sr-only">New</span>
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>
            <section className="w-full max-w-4xl space-y-8">{children}</section>
        </div>
    );
}
