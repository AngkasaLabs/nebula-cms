import { PostCover, PostStatus, statusColors, WorkspaceTitle } from '@/components/admin-workspace';
import { ContentActivity, type Day } from '@/components/content-activity';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import AppLayout from '@/layouts/app-layout';
import type { SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, File, FileText, Folder, Images, Tag } from 'lucide-react';

interface Stats {
    posts: {
        total: number;
        published: number;
        draft: number;
        trend: number;
    };
    categories: {
        total: number;
        trend: number;
    };
    tags: {
        total: number;
        trend: number;
    };
    media: {
        total: number;
        trend: number;
    };
}

interface RecentPost {
    id: number;
    title: string;
    status: string;
    created_at: string;
    cover?: string | null;
    author: {
        name: string;
    };
}

interface RecentMedia {
    id: number;
    name: string;
    url: string;
    mime_type: string;
    created_at: string;
}

interface Props {
    activity: Day[];
    statusDistribution: Record<string, number>;
    stats: Stats;
    recentPosts: RecentPost[];
    recentMedia: RecentMedia[];
}

export default function Dashboard({ activity, stats, recentPosts, recentMedia, statusDistribution }: Props) {
    const { auth, translations, locale } = usePage<SharedData>().props;
    const can = (k: string) => auth.permissions?.includes(k);
    const t = (key: string) => translations.common['dash_' + key] ?? key;
    const posts = can('view content') ? route('admin.posts.index') : null;
    const media = can('view media') ? route('admin.media.index') : null;

    const today = activity[activity.length - 1]?.date;

    const formatDate = (date: string) => new Date(date).toLocaleDateString(locale, { dateStyle: 'medium', timeZone: 'UTC' });
    const inventory = [
        ['posts', stats.posts.total, posts, FileText],
        ['categories', stats.categories.total, can('view categories') ? route('admin.categories.index') : null, Folder],
        ['tags', stats.tags.total, can('view categories') ? route('admin.tags.index') : null, Tag],
        ['media', stats.media.total, media, Images],
    ] as const;
    const statuses = Object.entries(statusDistribution).sort(([, a], [, b]) => b - a);
    const heading = (key: string, url?: string | null) => (
        <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-[17px] font-semibold tracking-tight">{t(key)}</h2>
            {url && (
                <Link href={url} className="text-muted-foreground hover:text-primary flex items-center gap-1.5 text-[13px] font-medium">
                    {t('all')}
                    <ArrowRight size={14} />
                </Link>
            )}
        </div>
    );
    return (
        <AppLayout breadcrumbs={[{ title: t('title'), href: route('admin.dashboard') }]}>
            <Head title={t('title')} />
            <div className="admin-page">
                <WorkspaceTitle
                    title={t('summary')}
                    detail={
                        today && (
                            <time className="hidden sm:inline" dateTime={today}>
                                {new Date(today + 'T00:00:00Z').toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' })}
                            </time>
                        )
                    }
                    create={can('create content') ? route('admin.posts.create') : undefined}
                    label={t('create')}
                />
                <ContentActivity activity={activity} locale={locale} t={t} />
                <div className="mt-8 grid grid-cols-1 gap-9 xl:grid-cols-[minmax(0,1fr)_19rem] 2xl:gap-12">
                    <section className="min-w-0">
                        {heading('recent', posts)}
                        {recentPosts.length ? (
                            <Table className="table-fixed [&_td:first-child]:pl-3 [&_th:first-child]:pl-3">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>{translations.common.title}</TableHead>
                                        <TableHead className="hidden w-[20%] lg:table-cell">{t('author')}</TableHead>
                                        <TableHead className="hidden w-32 sm:table-cell">{t('date')}</TableHead>
                                        <TableHead className="w-28 sm:w-32">{translations.common.status}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recentPosts.map((p) => {
                                        const edit = p.status === 'draft' && can('edit content');
                                        const href = edit ? route('admin.posts.edit', p.id) : posts ? route('admin.posts.show', p.id) : null;
                                        return (
                                            <TableRow key={p.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <PostCover src={p.cover} />
                                                        <div className="min-w-0">
                                                            {href ? (
                                                                <Link
                                                                    className="hover:text-primary block truncate font-semibold"
                                                                    title={p.title}
                                                                    href={href}
                                                                >
                                                                    {p.title}
                                                                </Link>
                                                            ) : (
                                                                <span className="block truncate">{p.title}</span>
                                                            )}
                                                            <time className="text-muted-foreground text-xs sm:hidden">
                                                                {formatDate(p.created_at)}
                                                            </time>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground hidden truncate lg:table-cell">{p.author.name}</TableCell>
                                                <TableCell className="text-muted-foreground hidden sm:table-cell">
                                                    {formatDate(p.created_at)}
                                                </TableCell>
                                                <TableCell>
                                                    <PostStatus status={p.status} />
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        ) : (
                            <p className="text-muted-foreground border-t py-6 text-sm">{t('empty')}</p>
                        )}
                    </section>
                    <aside className="grid min-w-0 content-start gap-7 md:grid-cols-2 xl:grid-cols-1 xl:border-l xl:pl-8">
                        <section>
                            <h2 className="mb-3 text-[17px] font-semibold tracking-tight">{translations.common.library}</h2>
                            {inventory.map(([k, count, url, Icon]) => {
                                const row = (
                                    <>
                                        <Icon className="text-muted-foreground" size={16} />
                                        {t(k)}
                                        <strong className="ml-auto font-semibold">{count}</strong>
                                    </>
                                );
                                return (
                                    <div key={k}>
                                        {url ? (
                                            <Link href={url} className="hover:text-primary flex items-center gap-3 py-2.5 text-sm">
                                                {row}
                                            </Link>
                                        ) : (
                                            <div className="flex items-center gap-3 py-2.5 text-sm">{row}</div>
                                        )}
                                        {k === 'posts' && statuses.length > 0 && (
                                            <div className="mb-2 border-b pb-4">
                                                <div className="mt-1 mb-3 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
                                                    {statuses.map(([key, n]) => (
                                                        <span key={key} style={{ flex: n, background: statusColors[key] ?? 'var(--draft)' }} />
                                                    ))}
                                                </div>
                                                <div className="flex flex-wrap gap-x-4 gap-y-1">
                                                    {statuses.map(([key, n]) => {
                                                        const value = (
                                                            <>
                                                                <span
                                                                    className="size-1.5 rounded-full"
                                                                    style={{ background: statusColors[key] ?? 'var(--draft)' }}
                                                                />
                                                                {t(key)} {n}
                                                            </>
                                                        );
                                                        const percent = Math.round((n / stats.posts.total) * 100) + '%';
                                                        return posts ? (
                                                            <Link
                                                                key={key}
                                                                title={percent}
                                                                href={posts + '?status=' + key}
                                                                className="text-muted-foreground hover:text-primary flex items-center gap-1.5 text-[13px]"
                                                            >
                                                                {value}
                                                            </Link>
                                                        ) : (
                                                            <span className="flex items-center gap-1.5 text-sm" key={key}>
                                                                {value}
                                                            </span>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </section>
                        <section className="min-w-0">
                            {heading('files', media)}
                            <div className="grid grid-cols-4 gap-2">
                                {recentMedia.map((m) => (
                                    <a
                                        key={m.id}
                                        href={m.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-muted hover:ring-primary grid aspect-square place-items-center overflow-hidden rounded-md border hover:ring-2"
                                        title={m.name + ' · ' + formatDate(m.created_at)}
                                        aria-label={m.name}
                                    >
                                        {m.mime_type?.startsWith('image/') ? (
                                            <img alt="" className="size-full object-cover" src={m.url} />
                                        ) : (
                                            <File size={18} />
                                        )}
                                    </a>
                                ))}
                            </div>
                            {!recentMedia.length && <p className="text-muted-foreground text-sm">{t('nofiles')}</p>}
                        </section>
                    </aside>
                </div>
            </div>
        </AppLayout>
    );
}
