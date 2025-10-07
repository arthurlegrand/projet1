export default function Index() {
    return (
        <main className="max-w-3xl mx-auto p-6">
            <div className="text-center">
                <h1 className="text-3xl my-4 font-semibold mb-2 nhitec-red">Accueil</h1>
                <p className="text-lg text-gray-700 mb-4">
                    Bienvenue sur ce petit tuto Laravel + Inertia (React).
                </p>
                <div className="flex items-center justify-center gap-3">
                    <a className="rounded-md border p-1 bg-gray-50 " href="/about">Voir "A propos"</a>
                    <a className="rounded-md border p-1 bg-gray-50 " href="/services">Voir les services</a>
                </div>
            </div>
        </main>
    );
}