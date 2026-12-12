import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useSidebar } from '@/components/ui/sidebar';
import type { NavItem, SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { CornerDownLeft, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function MenuSearch({ items }: { items: NavItem[] }) {
    const {
        translations: { common },
    } = usePage<SharedData>().props;
    const { state, isMobile, setOpenMobile } = useSidebar();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [current, setCurrent] = useState(0);
    const selected = useRef<HTMLAnchorElement>(null);
    const compact = state === 'collapsed' && !isMobile;
    const matches = items
        .flatMap((item) =>
            item.items?.length
                ? item.items.map((child) => ({ ...child, parent: item.title, icon: item.icon }))
                : item.href
                  ? [{ title: item.title, href: item.href, parent: '', icon: item.icon }]
                  : [],
        )
        .filter((item) => (item.parent + ' ' + item.title).toLowerCase().includes(query.trim().toLowerCase()));
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k' || event.defaultPrevented) return;
            const target = event.target as HTMLElement;
            if (target.isContentEditable || target.closest('input,textarea,select,[role=dialog]')) return;
            event.preventDefault();
            setOpen(true);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);
    useEffect(() => {
        if (!open) {
            setQuery('');
            setCurrent(0);
        }
    }, [open]);
    useEffect(() => {
        selected.current?.scrollIntoView({ block: 'nearest' });
    }, [current, query, open]);
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                aria-label={common.menu_search}
                className="bg-background text-muted-foreground hover:border-input flex h-8 items-center justify-center gap-2 rounded-md border px-2 text-[13px]"
            >
                <Search size={15} />
                {!compact && (
                    <>
                        <span>{common.menu_search}</span>
                        <kbd className="ml-auto hidden font-sans text-xs md:block">
                            {typeof navigator !== 'undefined' && /mac/i.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}
                        </kbd>
                    </>
                )}
            </DialogTrigger>
            <DialogContent aria-describedby={undefined} className="gap-0 overflow-hidden p-0">
                <DialogTitle className="sr-only">{common.menu_search}</DialogTitle>
                <div className="flex items-center gap-3 border-b px-4 py-3 pr-12">
                    <Search size={18} />
                    <input
                        autoFocus
                        type="search"
                        className="min-w-0 flex-1 bg-transparent outline-none"
                        placeholder={common.menu_search}
                        aria-label={common.menu_search}
                        value={query}
                        onChange={(e) => {
                            setCurrent(0);
                            setQuery(e.target.value);
                        }}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                selected.current?.click();
                            }
                            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                                event.preventDefault();
                                setCurrent((c) => Math.max(0, Math.min(matches.length - 1, c + (event.key === 'ArrowUp' ? -1 : 1))));
                            }
                        }}
                    />
                </div>
                <div className="max-h-[55vh] overflow-y-auto p-2">
                    {matches.length ? (
                        matches.map(({ title, parent, icon: Icon, href }, i) => (
                            <Link
                                key={href + i}
                                href={href}
                                ref={current === i ? selected : null}
                                onClick={() => {
                                    setOpen(false);
                                    setOpenMobile(false);
                                }}
                                className={
                                    'hover:bg-muted flex items-center gap-3 rounded-md p-2.5 text-sm ' +
                                    (current === i ? 'bg-accent text-accent-foreground' : '')
                                }
                            >
                                {Icon && <Icon size={16} />}
                                {parent && <span className="text-muted-foreground">{parent} /</span>}
                                {title}
                                {current === i && <CornerDownLeft size={14} className="ml-auto" />}
                            </Link>
                        ))
                    ) : (
                        <p className="text-muted-foreground p-5 text-center text-sm">{common.menu_empty}</p>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
