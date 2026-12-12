import { DirectorySearch, WorkspaceTitle } from '@/components/admin-workspace';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Pagination } from '@/components/ui/pagination';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import type { SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Edit2, Eye, Mail, MoreHorizontal, Shield, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
interface User {
    id: number;
    name: string;
    email: string;
    roles: { name: string }[];
    avatar: string | null;
    created_at: string;
}

interface Props {
    users: {
        data: User[];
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
        title: 'Users',
        href: route('admin.users.index'),
    },
];

export default function Index({ users, filters }: Props) {
    const {
        auth,
        translations: { common },
        locale,
    } = usePage<SharedData>().props;
    const can = (action: string) => auth.permissions.includes(action + ' users');
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (value: string) => {
        setSearch(value);
        router.get(
            route('admin.users.index'),
            { search: value },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
            router.delete(route('admin.users.destroy', id), {
                onSuccess: () => {
                    toast.success('Pengguna berhasil dihapus');
                },
                onError: () => {
                    toast.error('Gagal menghapus pengguna');
                },
            });
        }
    };

    const getInitials = useInitials();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={common.users} />

            <div className="admin-page">
                <WorkspaceTitle title={common.users} label="Add user" create={can('create') ? route('admin.users.create') : undefined} />
                <DirectorySearch label="Search users" value={search} onChange={handleSearch} />
                <div>
                    <Table className="[&_td:first-child]:pl-3 [&_th:first-child]:pl-3">
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="w-[100px]">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {!users.data.length && (
                                <TableRow>
                                    <TableCell className="text-muted-foreground text-center" colSpan={4}>
                                        No users found
                                    </TableCell>
                                </TableRow>
                            )}
                            {users.data.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={user.avatar || '/placeholder.svg'} alt={user.name} />
                                                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <Link className="hover:text-primary font-semibold" href={route('admin.users.show', user.id)}>
                                                    {user.name}
                                                </Link>
                                                <div className="text-muted-foreground text-[13px]">
                                                    Joined{' '}
                                                    {new Date(user.created_at).toLocaleDateString(locale, {
                                                        day: 'numeric',
                                                        month: 'long',
                                                        year: 'numeric',
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Mail className="h-4 w-4" />
                                            {user.email}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-1">
                                            {user.roles.map((role) => (
                                                <Badge key={role.name} variant="secondary">
                                                    <Shield className="mr-1 h-3 w-3" />
                                                    {role.name}
                                                </Badge>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-label={'Actions for ' + user.name} variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-40">
                                                <DropdownMenuItem asChild>
                                                    <Link href={route('admin.users.show', user.id)} className="flex w-full items-center">
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        {common.view}
                                                    </Link>
                                                </DropdownMenuItem>
                                                {can('edit') && (
                                                    <DropdownMenuItem asChild>
                                                        <Link href={route('admin.users.edit', user.id)} className="flex w-full items-center">
                                                            <Edit2 className="mr-2 h-4 w-4" />
                                                            Edit
                                                        </Link>
                                                    </DropdownMenuItem>
                                                )}
                                                {can('delete') && (
                                                    <>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem onClick={() => handleDelete(user.id)} className="flex items-center">
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Delete
                                                        </DropdownMenuItem>
                                                    </>
                                                )}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                {users.last_page > 1 && (
                    <Pagination className="mt-5" currentPage={users.current_page} lastPage={users.last_page} queryParams={{ search }} />
                )}
            </div>
        </AppLayout>
    );
}
