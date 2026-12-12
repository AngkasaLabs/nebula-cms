import { PostStatus, StatusFilters, WorkspaceTitle } from '@/components/admin-workspace';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Pagination } from '@/components/ui/pagination';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import type { Page, SharedData } from '@/types';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { Ellipsis, PenLine, Search } from 'lucide-react';
import { toast } from 'sonner';

interface Props {
    pages: {
        data: Page[];
        current_page: number;
        last_page: number;
    };
    filters: {
        search: string;
        status: string;
    };
}

export default function Index({ pages, filters }: Props) {
    const {
        auth,
        locale,
        translations: { common: c },
    } = usePage<SharedData>().props;
    const can = (action: string) => auth.permissions.includes(action + ' content');
    const breadcrumbs = [
        { title: c.dash_title, href: route('admin.dashboard') },
        { title: c.pages, href: route('admin.pages.index') },
    ];
    const {
        data,
        setData,
        delete: destroy,
    } = useForm({
        search: filters.search ?? '',
        status: filters.status,
    });

    const handleSearch = (value: string) => {
        setData('search', value);
        router.get(route('admin.pages.index'), { ...data, search: value }, { replace: true, preserveState: true, preserveScroll: true });
    };

    const handleStatusChange = (value: string) => {
        setData('status', value);
        router.get(route('admin.pages.index'), { ...data, status: value }, { replace: true, preserveState: true, preserveScroll: true });
    };

    const handleDelete = (id: number) => {
        if (confirm(c.delete_page)) {
            destroy(route('admin.pages.destroy', id), {
                onSuccess: () => {
                    toast.success(c.deleted_page);
                },
            });
        }
    };

    const handlePublish = (id: number, currentStatus: string) => {
        const routeName = currentStatus === 'draft' ? 'admin.pages.publish' : 'admin.pages.unpublish';
        router.post(
            route(routeName, id),
            {},
            {
                onSuccess: () => {
                    toast.success(c.updated_page);
                },
            },
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={c.pages} />
            <div className="admin-page">
                <WorkspaceTitle title={c.pages} label={c.add_page} create={can('create') ? route('admin.pages.create') : undefined} />
                <StatusFilters value={data.status} options={['all', 'published', 'draft']} onChange={handleStatusChange} />
                <div>
                    <div className="relative my-5 w-full sm:max-w-[20rem]">
                        <Search className="text-muted-foreground absolute top-2.5 left-3 size-4" />
                        <Input
                            type="search"
                            aria-label={c.search_pages}
                            placeholder={c.search_pages + '…'}
                            value={data.search}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                    {pages.data.length === 0 ? (
                        <div className="text-muted-foreground border-y py-16 text-center text-sm">{c.empty_pages}</div>
                    ) : (
                        <Table className="table-fixed [&_td:first-child]:pl-3 [&_th:first-child]:pl-3">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{c.title}</TableHead>
                                    <TableHead className="w-28 sm:w-32">{c.status}</TableHead>
                                    <TableHead className="hidden w-1/5 lg:table-cell">{c.dash_author}</TableHead>
                                    <TableHead className="hidden w-32 sm:table-cell">{c.created}</TableHead>
                                    <TableHead className="w-[4.75rem]">
                                        <span className="sr-only">{c.actions}</span>
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pages.data.map((page) => (
                                    <TableRow key={page.id}>
                                        <TableCell>
                                            <Link
                                                className="hover:text-primary block truncate font-semibold"
                                                href={route('admin.pages.show', page.id)}
                                                title={page.title}
                                            >
                                                {page.title}
                                            </Link>
                                        </TableCell>
                                        <TableCell>
                                            <PostStatus status={page.status} />
                                        </TableCell>
                                        <TableCell className="text-muted-foreground hidden truncate lg:table-cell">{page.user?.name}</TableCell>
                                        <TableCell className="text-muted-foreground hidden sm:table-cell">
                                            {new Date(page.created_at).toLocaleDateString(locale, { dateStyle: 'medium', timeZone: 'UTC' })}
                                        </TableCell>
                                        <TableCell>
                                            <div className="text-muted-foreground flex items-center justify-end">
                                                {can('edit') && (
                                                    <Button asChild variant="ghost" size="icon" className="size-8">
                                                        <Link
                                                            title={c.edit}
                                                            aria-label={c.edit + ' ' + page.title}
                                                            href={route('admin.pages.edit', page.id)}
                                                        >
                                                            <PenLine />
                                                        </Link>
                                                    </Button>
                                                )}
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="size-8"
                                                            aria-label={c.actions + ' ' + page.title}
                                                        >
                                                            <Ellipsis />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem asChild>
                                                            <Link href={route('admin.pages.show', page.id)}>{c.view}</Link>
                                                        </DropdownMenuItem>
                                                        {can('publish') && (
                                                            <DropdownMenuItem onSelect={() => handlePublish(page.id, page.status)}>
                                                                {page.status === 'draft' ? c.publish : c.to_draft}
                                                            </DropdownMenuItem>
                                                        )}
                                                        {can('delete') && (
                                                            <>
                                                                <DropdownMenuSeparator />
                                                                <DropdownMenuItem className="text-destructive" onSelect={() => handleDelete(page.id)}>
                                                                    {c.delete}
                                                                </DropdownMenuItem>
                                                            </>
                                                        )}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>

                {pages.last_page > 1 && (
                    <div className="mt-4">
                        <Pagination
                            currentPage={pages.current_page}
                            lastPage={pages.last_page}
                            queryParams={{ search: data.search, status: data.status }}
                        />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
