import { router } from '@inertiajs/react';

export default function PostsIndex({ posts = [] }) {
    return (
        <div className="max-w-3xl mx-auto p-6">
            <div className="text-center my-4">
                <h1 className="text-3xl font-semibold nhitec-red">Publications</h1>
            </div>

            <div className="rounded-md border bg-white">
                {posts.length === 0 ? (
                    <div className="p-4 text-gray-500">Aucune publication n'a été trouvée.</div>
                ) : (
                    <ul className="divide-y">
                        {posts.map((p) => (
                            <li key={p.id} className="p-4 flex items-center justify-between">
                                <div>
                                    <a className="nhitec-red hover:underline" href={route('posts.show', p.id)}>
                                        {p.title}
                                    </a>
                                    <div className="text-xs text-gray-500">#{p.id}</div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <a className="rounded-md border px-2 py-1 text-sm" href={route('posts.show', p.id)}>
                                            Voir
                                        </a>

                                    <a className="rounded-md border px-2 py-1 text-sm" href={route('posts.edit', p.id)}>
                                        Modifier
                                    </a>
                                    <button
                                        type="button"
                                        className='rounded-md border px-2 py-1 text-sm'
                                        onClick={() => {
                                            if (confirm('Supprimer cette publication ?')) {
                                                router.delete(route('posts.destroy', p.id));
                                            }
                                        }}
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="text-center mt-6">
                <a className="rounded-md border p-2 bg-gray-50 text-gray-700" href={route('posts.create')}>
                    Créer une publication
                </a>
            </div>
        </div>
    );
}