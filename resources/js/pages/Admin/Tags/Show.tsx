import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { DEFAULT_TAG_COLOR, getContrastColor } from '@/lib/tag-color';
import { Head, Link } from '@inertiajs/react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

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
    tag: Tag;
}

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: route('admin.dashboard'),
    },
    {
        title: 'Tags',
        href: route('admin.tags.index'),
    },
    {
        title: 'Show',
    },
];

export default function Show({ tag }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Tag: ${tag.name}`} />

            <div className="admin-page admin-detail">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <h1 className="admin-heading">{tag.name}</h1>
                    <div className="flex space-x-2">
                        <Link href={route('admin.tags.edit', tag.id)}>
                            <Button variant="outline">Edit</Button>
                        </Link>
                        <Link href={route('admin.tags.index')}>
                            <Button variant="outline">Back</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Tag Information</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                            <div>
                                <h3 className="font-medium">Name</h3>
                                <p>{tag.name}</p>
                            </div>
                            <div>
                                <h3 className="font-medium">Slug</h3>
                                <p>{tag.slug}</p>
                            </div>
                            <div>
                                <h3 className="font-medium">Description</h3>
                                <p>{tag.description}</p>
                            </div>
                            <div>
                                <h3 className="font-medium">Color</h3>
                                <Badge
                                    style={{
                                        backgroundColor: tag.color ?? DEFAULT_TAG_COLOR,
                                        color: getContrastColor(tag.color),
                                    }}
                                >
                                    {tag.color ?? DEFAULT_TAG_COLOR}
                                </Badge>
                            </div>
                            <div>
                                <h3 className="font-medium">Created At</h3>
                                <p>
                                    {format(new Date(tag.created_at), 'dd MMMM yyyy HH:mm', {
                                        locale: id,
                                    })}
                                </p>
                            </div>
                            <div>
                                <h3 className="font-medium">Updated At</h3>
                                <p>
                                    {format(new Date(tag.updated_at), 'dd MMMM yyyy HH:mm', {
                                        locale: id,
                                    })}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
