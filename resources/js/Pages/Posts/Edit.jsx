import { useForm } from '@inertiajs/react';

export default function PostsEdit({ post }) {
    const { data, setData, put, processing, errors } = useForm({
        title: post.title || '',
        body: post.body || '',
    });

    if (!post) {
        return <div className='max-w-3xl mx-auto p-6'>Publication introuvable.</div>;
    }

    const submit = (event) => {
        event.preventDefault();
        put(route('posts.update', post.id));
    };

    return (
        <div className="max-w-3xl mx-auto p-6">
            <div className="text-center mb-4">
                <h1 className="text-3xl font-semibold nhitec-red">Modifier la publication {post.id}</h1>
            </div>

            <form onSubmit={submit} className="rounded-md border bg-white p-4 space-y-3">
                <div>
                    <label className="block text-sm font-medium mb-1">Titre</label>
                    <input
                        type="text"
                        className="w-full rounded-md border p-2"
                        value={data.title}
                        onChange={e => setData('title', e.currentTarget.value)}
                    />
                    {errors.title && <div className="text-sm text-red-600 mt-1">{errors.title}</div>}
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Contenu</label>
                    <textarea
                        className="w-full rounded-md border p-2 min-h-[10rem]"
                        value={data.body}
                        onChange={e => setData('body', e.currentTarget.value)}
                    ></textarea>
                    {errors.body && <div className="text-sm text-red-600 mt-1">{errors.body}</div>}
                </div>

                <div className="flex items-center gap-2">
                    <button className="rounded-md border px-3 py-1 bg-gray-50" disabled={processing}>
                        Enregistrer
                    </button>
                    <a className="rounded-md border px-3 py-1" href={route('posts.show', post.id)}>Annuler</a>
                </div>
            </form>
        </div>
    );
}