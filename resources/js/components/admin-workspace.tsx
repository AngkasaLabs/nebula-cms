import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Eye, FileText, PenLine, Plus, Search } from 'lucide-react';
import { useState, type ReactNode } from 'react';

export function WorkspaceTitle({ title, detail, create, label }: { title: string; detail?: ReactNode; create?: string; label: string }) {
    return (
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="admin-heading">{title}</h1>
                {detail && <span className="text-muted-foreground text-sm">{detail}</span>}
            </div>
            {create && (
                <Button className="rounded-lg px-4 font-semibold" asChild>
                    <Link href={create}>
                        <Plus />
                        {label}
                    </Link>
                </Button>
            )}
        </div>
    );
}

export const statusColors: Record<string, string> = {
    draft: 'var(--draft)',
    published: 'var(--published)',
    scheduled: 'var(--scheduled)',
    pending_review: 'var(--review)',
};
export function PostStatus({ status }: { status: string }) {
    const {
        translations: { common },
    } = usePage<SharedData>().props;
    return (
        <span className="inline-flex items-center gap-2 text-[13px] font-medium whitespace-normal">
            <span className="size-[7px] shrink-0 rounded-full" style={{ background: statusColors[status] ?? 'var(--draft)' }} />
            {common[status === 'draft' ? 'dash_single_draft' : 'dash_' + status] ?? status.replaceAll('_', ' ')}
        </span>
    );
}
export function PostCover({ src }: { src?: string | null }) {
    const [broken, setBroken] = useState('');
    return (
        <span
            aria-hidden
            className="bg-muted text-muted-foreground hidden h-10 w-12 shrink-0 place-items-center overflow-hidden rounded-md border sm:grid"
        >
            {src && broken !== src ? (
                <img src={src} onError={() => setBroken(src)} alt="" className="size-full object-cover" loading="lazy" />
            ) : (
                <FileText size={18} strokeWidth={1.5} />
            )}
        </span>
    );
}

export function StatusFilters({
    options,
    value,
    counts,
    onChange,
    disabled,
}: {
    options: readonly string[];
    value: string;
    counts?: Record<string, number>;
    onChange: (status: string) => void;
    disabled?: boolean;
}) {
    const {
        translations: { common: c },
    } = usePage<SharedData>().props;
    const total = Object.values(counts ?? {}).reduce((a, b) => a + Number(b), 0);
    const countFor = (key: string) => (key === 'all' ? total : (counts?.[key] ?? 0));
    const labelFor = (key: string) => (key === 'all' ? c.all : c['dash_' + key]);
    return (
        <>
            <Select value={value} onValueChange={onChange} disabled={disabled}>
                <SelectTrigger className="sm:hidden" aria-label={c.status}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {options.map((key) => (
                        <SelectItem key={key} value={key}>
                            {labelFor(key)}
                            {counts ? ' (' + countFor(key) + ')' : ''}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <div className="hidden gap-5 overflow-x-auto border-b sm:flex lg:gap-6" aria-label={c.status} role="group">
                {options.map((key) => (
                    <button
                        type="button"
                        key={key}
                        disabled={disabled}
                        aria-pressed={value === key}
                        className="text-muted-foreground hover:text-foreground aria-pressed:border-primary aria-pressed:text-primary flex shrink-0 items-center gap-2 border-b-2 border-transparent pb-3 text-sm font-medium"
                        onClick={() => onChange(key)}
                    >
                        {labelFor(key)}
                        {counts && (
                            <span
                                className={'rounded-md px-1.5 text-xs leading-5 ' + (value === key ? 'bg-accent text-accent-foreground' : 'bg-muted')}
                            >
                                {countFor(key)}
                            </span>
                        )}
                    </button>
                ))}
            </div>
        </>
    );
}

export function DirectorySearch({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
    return (
        <div className="relative mb-5 w-full sm:max-w-[20rem]">
            <Search className="text-muted-foreground absolute top-2.5 left-3 size-4" />
            <Input
                type="search"
                aria-label={label}
                placeholder={label + '…'}
                className="pl-9"
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}

export function RowActions({ name, view, edit }: { name: string; view: string; edit?: string | null }) {
    const {
        translations: { common: c },
    } = usePage<SharedData>().props;
    return (
        <div className="text-muted-foreground flex justify-end">
            <Button asChild size="icon" variant="ghost" className="size-8">
                <Link aria-label={c.view + ' ' + name} title={c.view} href={view}>
                    <Eye />
                </Link>
            </Button>
            {edit && (
                <Button asChild size="icon" variant="ghost" className="size-8">
                    <Link aria-label={c.edit + ' ' + name} title={c.edit} href={edit}>
                        <PenLine />
                    </Link>
                </Button>
            )}
        </div>
    );
}
