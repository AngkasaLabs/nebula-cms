import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface Props {
    category?: {
        id: number;
        name: string;
        description: string;
    };
}

export default function Form({ category }: Props) {
    const [values, setValues] = useState({
        name: category?.name || '',
        description: category?.description || '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (category) {
            router.put(route('admin.categories.update', category.id), values);
        } else {
            router.post(route('admin.categories.store'), values);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h1 className="admin-heading mb-7">{category ? 'Edit Category' : 'Create Category'}</h1>
                <Card>
                    <CardContent className="grid gap-4">
                        <div>
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                type="text"
                                value={values.name}
                                onChange={(e) =>
                                    setValues({
                                        ...values,
                                        name: e.target.value,
                                    })
                                }
                            />
                        </div>
                        <div>
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={values.description}
                                onChange={(e) =>
                                    setValues({
                                        ...values,
                                        description: e.target.value,
                                    })
                                }
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-4 flex justify-end">
                    <Button type="submit">{category ? 'Update' : 'Create'} Category</Button>
                </div>
            </form>
        </div>
    );
}
