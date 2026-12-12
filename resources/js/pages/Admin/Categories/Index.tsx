import { DirectorySearch, RowActions, WorkspaceTitle } from '@/components/admin-workspace';
import type { SharedData } from '@/types';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { FolderTree } from 'lucide-react';
import { Fragment, useState, type ReactElement } from 'react';

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
    created_at: string;
    updated_at: string;
    posts_count: number;
    children?: Category[];
}

interface Props {
    categories: Category[];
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
        title: 'Categories',
    },
];

export default function Index({ categories, filters = { search: '' } }: Props) {
    const {
        auth,
        translations: { common },
        locale,
    } = usePage<SharedData>().props;
    const can = (action: string) => auth.permissions.includes(action + ' categories');
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (value: string) => {
        setSearch(value);
        router.get(route('admin.categories.index'), { search: value }, { preserveState: true });
    };

    const renderCategories = (categories: Category[], depth = 0): ReactElement[] => {
        return categories.map((category) => (
            <Fragment key={category.id}>
                <TableRow>
                    <TableCell>
                        <Link
                            style={{ paddingInlineStart: depth * 16 }}
                            className="hover:text-primary font-semibold"
                            href={route('admin.categories.show', category.id)}
                        >
                            {depth > 0 && (
                                <span aria-hidden className="text-muted-foreground mr-2">
                                    ↳
                                </span>
                            )}
                            {category.name}
                        </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{category.slug}</TableCell>
                    <TableCell className="text-muted-foreground max-w-xs break-words whitespace-normal">{category.description || '—'}</TableCell>
                    <TableCell>{new Date(category.created_at).toLocaleDateString(locale, { dateStyle: 'medium' })}</TableCell>
                    <TableCell>
                        <RowActions
                            name={category.name}
                            view={route('admin.categories.show', category.id)}
                            edit={can('edit') ? route('admin.categories.edit', category.id) : undefined}
                        />
                    </TableCell>
                </TableRow>
                {category.children && renderCategories(category.children, depth + 1)}
            </Fragment>
        ));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={common.dash_categories} />

            <div className="admin-page">
                <WorkspaceTitle
                    title={common.dash_categories}
                    label="Create category"
                    create={can('create') ? route('admin.categories.create') : undefined}
                />
                <DirectorySearch label="Search categories" value={search} onChange={handleSearch} />
                <div>
                    {categories.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-lg px-4 py-12">
                            <FolderTree className="mb-4 h-12 w-12 text-gray-400" />
                            <h3 className="mb-1 text-lg font-medium">No categories found</h3>
                        </div>
                    ) : (
                        <Table className="[&_td:first-child]:pl-3 [&_th:first-child]:pl-3">
                            <TableHeader>
                                <TableRow className="border-b">
                                    <TableHead>Name</TableHead>
                                    <TableHead>Slug</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Created At</TableHead>
                                    <TableHead className="w-20">
                                        <span className="sr-only">Actions</span>
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>{renderCategories(categories)}</TableBody>
                        </Table>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
