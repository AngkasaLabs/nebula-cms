import { DirectorySearch, WorkspaceTitle } from '@/components/admin-workspace';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Pagination } from '@/components/ui/pagination';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Edit2, Lock, MoreHorizontal, Shield, ShieldPlus, Trash2, Users2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Permission {
    id: number;
    name: string;
}

interface Role {
    id: number;
    name: string;
    permissions: Permission[];
    users_count: number;
    created_at: string;
}

interface Props {
    roles: {
        data: Role[];
        current_page: number;
        last_page: number;
    };
    filters: {
        search: string;
    };
}

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: route('admin.dashboard'),
    },
    {
        title: 'Roles',
        href: route('admin.roles.index'),
    },
];

export default function Index({ roles, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (value: string) => {
        setSearch(value);
        router.get(
            route('admin.roles.index'),
            { search: value },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus peran ini?')) {
            router.delete(route('admin.roles.destroy', id), {
                onSuccess: () => {
                    toast.success('Peran berhasil dihapus');
                },
                onError: () => {
                    toast.error('Gagal menghapus peran');
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Roles" />

            <div className="admin-page">
                <WorkspaceTitle title="Roles" label="Add role" create={route('admin.roles.create')} />
                <DirectorySearch label="Search roles" value={search} onChange={handleSearch} />
                <div>
                    {roles.data.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-4 py-12">
                            <Shield className="mb-4 h-12 w-12 text-gray-400" />
                            <h3 className="mb-1 text-lg font-medium">No roles found</h3>
                            <p className="mb-4 text-center">
                                {search ? 'No roles found matching your search' : 'Start by creating a new role to manage user access'}
                            </p>
                            <Link href={route('admin.roles.create')}>
                                <Button>
                                    <ShieldPlus className="mr-2 h-4 w-4" />
                                    Create First Role
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <Table className="[&_td:first-child]:pl-3 [&_th:first-child]:pl-3">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Permissions</TableHead>
                                    <TableHead>Users</TableHead>
                                    <TableHead className="w-[100px]">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {roles.data.map((role) => (
                                    <TableRow key={role.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full">
                                                    <Shield className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <div className="font-medium">{role.name}</div>
                                                    <div className="text-muted-foreground text-[13px]">
                                                        Created{' '}
                                                        {new Date(role.created_at).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric',
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {role.permissions.slice(0, 3).map((permission) => (
                                                    <Badge key={permission.id} variant="secondary">
                                                        <Lock className="mr-1 h-3 w-3" />
                                                        {permission.name}
                                                    </Badge>
                                                ))}
                                                {role.permissions.length > 3 && <Badge variant="secondary">+{role.permissions.length - 3}</Badge>}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Users2 className="h-4 w-4" />
                                                {role.users_count} users
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        aria-label={'Actions for ' + role.name}
                                                        variant="ghost"
                                                        className="text-muted-foreground hover:text-foreground h-8 w-8 p-0"
                                                    >
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-40">
                                                    <DropdownMenuItem asChild>
                                                        <Link href={route('admin.roles.edit', role.id)} className="flex w-full items-center">
                                                            <Edit2 className="mr-2 h-4 w-4" />
                                                            Edit
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        onClick={() => handleDelete(role.id)}
                                                        className="flex items-center text-red-500 hover:text-red-400"
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>

                {roles.last_page > 1 && (
                    <Pagination className="mt-5" currentPage={roles.current_page} lastPage={roles.last_page} queryParams={{ search }} />
                )}
            </div>
        </AppLayout>
    );
}
