import { PostCover, PostStatus, RowActions, StatusFilters, WorkspaceTitle } from '@/components/admin-workspace';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Pagination } from '@/components/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { DEFAULT_TAG_COLOR, getContrastColor } from '@/lib/tag-color';
import type { SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Archive, CheckCircle, ListFilter, Search, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Category {
    id: number;
    name: string;
}

interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featured_image?: string | null;
    featured_image_url?: string;
    status: 'draft' | 'published' | 'scheduled' | 'pending_review';
    published_at: string | null;
    category: Category | null;
    tags: {
        id: number;
        name: string;
        color: string | null;
    }[];
    created_at: string;
    updated_at: string;
}

interface Props {
    categories: Category[];
    statusCounts: Record<string, number>;
    posts: {
        data: Post[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search: string;
        status: string;
        category: string;
    };
}

const statuses = ['all', 'published', 'draft', 'scheduled', 'pending_review'] as const;
type Filters = Props['filters'];
export default function Index({ posts, filters, categories, statusCounts }: Props) {
    const {
        auth,
        locale,
        translations: { common: c },
    } = usePage<SharedData>().props;
    const can = (permission: string) => auth.permissions.includes(permission);
    const actions = [
        { key: 'draft', permission: 'edit content', label: c.to_draft, Icon: Archive },
        { key: 'publish', permission: 'publish content', label: c.publish, Icon: CheckCircle },
        { key: 'delete', permission: 'delete content', label: c.delete, Icon: Trash2 },
    ] as const;
    const available = actions.filter((a) => can(a.permission));
    const [selected, setSelected] = useState<number[]>([]);
    const [busy, setBusy] = useState(false);
    const [search, setSearch] = useState(filters.search ?? '');
    const { category, status } = filters;
    const filtered = search || category !== 'all' || status !== 'all';
    const date = (value: string) => new Date(value).toLocaleDateString(locale, { dateStyle: 'medium', timeZone: 'UTC' });
    const canCreate = can('create content');
    const visit = (patch: Partial<Filters>) => {
        const next = { search, status, category, ...patch };
        setSearch(next.search);
        setSelected([]);
        router.get(route('admin.posts.index'), next, { preserveState: true, replace: true, preserveScroll: true });
    };
    const run = (action: (typeof actions)[number]['key']) => {
        if (busy || !selected.length || !confirm(c['confirm_' + action])) return;
        setBusy(true);
        router.post(
            route('admin.posts.bulk-action'),
            { ids: selected, action },
            {
                onSuccess: () => {
                    setSelected([]);
                    toast.success(c.updated);
                },
                onError: () => toast.error(c.failed),
                onFinish: () => setBusy(false),
            },
        );
    };
    const reset = () => visit({ search: '', status: 'all', category: 'all' });
    return (
        <AppLayout
            breadcrumbs={[
                { title: c.dash_title, href: route('admin.dashboard') },
                { title: c.dash_posts, href: route('admin.posts.index') },
            ]}
        >
            <Head title={c.dash_posts} />
            <div className="admin-page">
                <WorkspaceTitle title={c.dash_posts} create={canCreate ? route('admin.posts.create') : undefined} label={c.dash_create} />
                <StatusFilters
                    options={statuses}
                    value={status}
                    counts={statusCounts}
                    onChange={(value) => visit({ status: value })}
                    disabled={busy}
                />
                <div className="flex flex-wrap items-center gap-3 py-5">
                    <div className="relative w-full sm:max-w-[20rem]">
                        <Search size={16} className="text-muted-foreground absolute top-2.5 left-3" />
                        <Input
                            disabled={busy}
                            type="search"
                            aria-label={c.search_posts}
                            placeholder={c.search_posts + '…'}
                            className="pl-9"
                            value={search}
                            onChange={(e) => visit({ search: e.target.value })}
                        />
                    </div>
                    <Select disabled={busy} value={category} onValueChange={(value) => visit({ category: value })}>
                        <SelectTrigger aria-label={c.category} className="w-auto max-w-56 gap-2">
                            <ListFilter />
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{c.all_categories}</SelectItem>
                            {categories.map((cat) => (
                                <SelectItem key={cat.id} value={String(cat.id)}>
                                    {cat.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {filtered && (
                        <Button variant="ghost" size="sm" disabled={busy} onClick={reset}>
                            <X />
                            {c.reset}
                        </Button>
                    )}
                </div>
                {selected.length > 0 && (
                    <div className="bg-accent text-accent-foreground sticky top-14 z-[11] mb-4 flex flex-wrap items-center gap-2 rounded-lg px-3 py-2 text-sm">
                        <Button
                            size="icon"
                            variant="ghost"
                            disabled={busy}
                            className="size-7"
                            onClick={() => setSelected([])}
                            aria-label={c.clear_selection}
                        >
                            <X />
                        </Button>
                        <strong className="mr-auto">
                            {selected.length} {c.selected}
                        </strong>
                        {available.map(({ key, label, Icon }) => (
                            <Button
                                key={key}
                                disabled={busy}
                                size="sm"
                                variant={key === 'delete' ? 'destructive' : 'outline'}
                                className={key === 'delete' ? '' : 'text-foreground'}
                                onClick={() => run(key)}
                            >
                                <Icon />
                                {label}
                            </Button>
                        ))}
                    </div>
                )}
                {posts.data.length === 0 ? (
                    <div className="text-muted-foreground border-y py-16 text-center text-sm">{filtered ? c.no_results : c.dash_empty}</div>
                ) : (
                    <Table containerClassName="overflow-visible" className="table-fixed [&_td:first-child]:pl-3 [&_th:first-child]:pl-3">
                        <TableHeader className={selected.length ? undefined : 'sticky top-14 z-10'}>
                            <TableRow>
                                {available.length > 0 && (
                                    <TableHead className="w-9">
                                        <Checkbox
                                            disabled={busy}
                                            aria-label={c.select_all}
                                            checked={selected.length === posts.data.length || (selected.length ? 'indeterminate' : false)}
                                            onCheckedChange={(checked) => setSelected(checked === true ? posts.data.map((p) => p.id) : [])}
                                        />
                                    </TableHead>
                                )}
                                <TableHead>{c.title}</TableHead>
                                <TableHead className="hidden w-32 lg:table-cell xl:w-[13%]">{c.category}</TableHead>
                                <TableHead className="hidden w-[14%] xl:table-cell">{c.tags}</TableHead>
                                <TableHead className="hidden w-32 sm:table-cell">{c.status}</TableHead>
                                <TableHead className="hidden w-32 2xl:table-cell">{c.published}</TableHead>
                                <TableHead className="hidden w-32 lg:table-cell">{c.created}</TableHead>
                                <TableHead className="w-[4.75rem]">
                                    <span className="sr-only">{c.actions}</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {posts.data.map((p) => {
                                const checked = selected.includes(p.id);
                                const view = route('admin.posts.show', p.id);
                                const edit = can('edit content') ? route('admin.posts.edit', p.id) : null;
                                const tags = p.tags.map((tag) => (
                                    <span key={tag.id} className="inline-flex max-w-full items-center gap-1.5 text-[13px]">
                                        <span
                                            className="size-2 shrink-0 rounded-sm"
                                            style={{
                                                backgroundColor: tag.color ?? DEFAULT_TAG_COLOR,
                                                boxShadow: getContrastColor(tag.color) === '#000000' ? 'inset 0 0 0 1px #0002' : undefined,
                                            }}
                                        />
                                        <span className="truncate">{tag.name}</span>
                                    </span>
                                ));
                                return (
                                    <TableRow key={p.id} data-state={checked ? 'selected' : undefined}>
                                        {available.length > 0 && (
                                            <TableCell>
                                                <Checkbox
                                                    disabled={busy}
                                                    aria-label={p.title}
                                                    checked={checked}
                                                    onCheckedChange={(value) =>
                                                        setSelected((ids) => (value === true ? [...ids, p.id] : ids.filter((i) => i !== p.id)))
                                                    }
                                                />
                                            </TableCell>
                                        )}
                                        <TableCell>
                                            <div className="flex min-w-0 items-center gap-3">
                                                <PostCover
                                                    src={p.featured_image_url || (typeof p.featured_image === 'string' ? p.featured_image : null)}
                                                />
                                                <div className="min-w-0">
                                                    <Link
                                                        className="hover:text-primary block truncate font-semibold"
                                                        title={p.title}
                                                        href={edit ?? view}
                                                    >
                                                        {p.title}
                                                    </Link>
                                                    {p.excerpt && (
                                                        <span className="text-muted-foreground mt-0.5 hidden truncate text-[13px] sm:block">
                                                            {p.excerpt}
                                                        </span>
                                                    )}
                                                    <div className="mt-1 sm:hidden">
                                                        <PostStatus status={p.status} />
                                                    </div>
                                                    <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 text-[13px] xl:hidden">
                                                        <span className="max-w-full truncate lg:hidden">{p.category?.name}</span>
                                                        {tags}
                                                    </div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden truncate lg:table-cell" title={p.category?.name}>
                                            {p.category?.name ?? '—'}
                                        </TableCell>
                                        <TableCell className="hidden xl:table-cell">
                                            <div className="flex flex-wrap gap-x-3 gap-y-1">{tags.length ? tags : '—'}</div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell">
                                            <PostStatus status={p.status} />
                                        </TableCell>
                                        <TableCell className="text-muted-foreground hidden 2xl:table-cell">
                                            {p.published_at ? date(p.published_at) : '—'}
                                        </TableCell>
                                        <TableCell className="text-muted-foreground hidden lg:table-cell">{date(p.created_at)}</TableCell>
                                        <TableCell>
                                            <RowActions name={p.title} view={view} edit={edit} />
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                )}
                {posts.last_page > 1 && (
                    <Pagination
                        className="mt-6"
                        currentPage={posts.current_page}
                        lastPage={posts.last_page}
                        queryParams={{ search, status, category }}
                    />
                )}
            </div>
        </AppLayout>
    );
}
