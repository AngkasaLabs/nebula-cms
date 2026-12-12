import { PostStatus } from '@/components/admin-workspace';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Page } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface Props {
    page: Page;
}

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: route('admin.dashboard'),
    },
    {
        title: 'Pages',
        href: route('admin.pages.index'),
    },
    {
        title: 'Detail',
    },
];

export default function Show({ page }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={page.title} />

            <div className="admin-page admin-detail">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <h1 className="admin-heading">{page.title}</h1>
                    <div className="flex gap-2">
                        <Link href={route('admin.pages.edit', page.id)}>
                            <Button variant="outline">Edit</Button>
                        </Link>
                        <Link href={route('admin.pages.index')}>
                            <Button variant="outline">Back</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <div className="space-y-4 lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Content</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: page.content }} />
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <div className="text-sm font-medium text-gray-500">Status</div>
                                    <PostStatus status={page.status} />
                                </div>

                                <div>
                                    <div className="text-sm font-medium text-gray-500">Author</div>
                                    <div>{page.user.name}</div>
                                </div>

                                <div>
                                    <div className="text-sm font-medium text-gray-500">Order</div>
                                    <div>{page.order}</div>
                                </div>

                                <div>
                                    <div className="text-sm font-medium text-gray-500">Created Date</div>
                                    <div>
                                        {format(new Date(page.created_at), 'dd MMMM yyyy', {
                                            locale: id,
                                        })}
                                    </div>
                                </div>

                                <div>
                                    <div className="text-sm font-medium text-gray-500">Last Updated</div>
                                    <div>
                                        {format(new Date(page.updated_at), 'dd MMMM yyyy', {
                                            locale: id,
                                        })}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>SEO</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <div className="text-sm font-medium text-gray-500">Meta Description</div>
                                    <div>{page.meta_description || '-'}</div>
                                </div>

                                <div>
                                    <div className="text-sm font-medium text-gray-500">Meta Keywords</div>
                                    <div>{page.meta_keywords || '-'}</div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
