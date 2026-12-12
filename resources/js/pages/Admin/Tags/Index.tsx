import { DirectorySearch, RowActions, WorkspaceTitle } from '@/components/admin-workspace';
import { Badge } from '@/components/ui/badge';
import type { SharedData } from '@/types';

import { Pagination } from '@/components/ui/pagination';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { DEFAULT_TAG_COLOR, getContrastColor } from '@/lib/tag-color';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Tags } from 'lucide-react';
import { useState } from 'react';

interface Tag {
    id: number;
    name: string;
    slug: string;
    description: string;
    color: string | null;
    created_at: string;
    updated_at: string;
}

interface Props {
    tags: {
        data: Tag[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters?: {
        search: string;
    };
}

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: route('admin.dashboard'),
    },
    {
        title: 'Tags',
    },
];

export default function Index({ tags, filters = { search: '' } }: Props) {
    const {
        auth,
        translations: { common },
        locale,
    } = usePage<SharedData>().props;
    const can = (action: string) => auth.permissions.includes(action + ' categories');
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (value: string) => {
        setSearch(value);
        router.get(route('admin.tags.index'), { search: value }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={common.dash_tags} />

            <div className="admin-page">
                <WorkspaceTitle title={common.dash_tags} label="Create tag" create={can('create') ? route('admin.tags.create') : undefined} />
                <DirectorySearch label="Search tags" value={search} onChange={handleSearch} />
                <div>
                    {tags.data.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-lg px-4 py-12">
                            <Tags className="mb-4 h-12 w-12" />
                            <h3 className="mb-1 text-lg font-medium">No tags found</h3>
                        </div>
                    ) : (
                        <Table className="[&_td:first-child]:pl-3 [&_th:first-child]:pl-3">
                            <TableHeader>
                                <TableRow className="border-b">
                                    <TableHead>Name</TableHead>
                                    <TableHead>Slug</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Color</TableHead>
                                    <TableHead>Created At</TableHead>
                                    <TableHead className="w-20">
                                        <span className="sr-only">Actions</span>
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {tags.data.map((tag) => (
                                    <TableRow key={tag.id}>
                                        <TableCell>
                                            <Link className="hover:text-primary font-semibold" href={route('admin.tags.show', tag.id)}>
                                                {tag.name}
                                            </Link>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{tag.slug}</TableCell>
                                        <TableCell className="text-muted-foreground max-w-xs break-words whitespace-normal">
                                            {tag.description || '—'}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                style={{
                                                    backgroundColor: tag.color ?? DEFAULT_TAG_COLOR,
                                                    color: getContrastColor(tag.color),
                                                }}
                                            >
                                                {tag.color ?? DEFAULT_TAG_COLOR}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{new Date(tag.created_at).toLocaleDateString(locale, { dateStyle: 'medium' })}</TableCell>
                                        <TableCell>
                                            <RowActions
                                                name={tag.name}
                                                view={route('admin.tags.show', tag.id)}
                                                edit={can('edit') ? route('admin.tags.edit', tag.id) : undefined}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>

                {/* Pagination */}
                {tags.last_page > 1 && (
                    <Pagination className="mt-5" currentPage={tags.current_page} lastPage={tags.last_page} queryParams={{ search }} />
                )}
            </div>
        </AppLayout>
    );
}
