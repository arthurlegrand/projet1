export function formatDateFrBe(value) {
    if(!value) return '';
    try {
        return new Date(value).toLocaleString('fr-BE', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    } catch (error) {
        return value;
    }
}

export default function PostsShow({ post }) {
    if (!post) return null;
    return (
        <div className="max-w-3xl mx-auto p-6">
            <div className="text-center mb-4">
                <h1 className="text-3xl font-semibold nhitec-red">{post.title}</h1>
                <div className="text-xs text-gray-500">#{post.id}</div>
            </div>

            <article className="rounded-md border bg-white p-4">
                <p className="text-gray-800 whitespace-pre-line">{post.body}</p>
                <div className="text-xs text-gray-500 mt-2">Publié le{formatDateFrBe(post.created_at)}</div>
            </article>
            
            <div className="text-center mt-6">
                <a className="rounded-md border p-1 bg-gray-50 text-gray-700" href={route('posts.index')}>
                    Retour à la liste
                </a>
            </div>
        </div>
    );
}