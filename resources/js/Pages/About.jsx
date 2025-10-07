export default function About() {
    return (
        <main className="max-w-3xl mx-auto p-6">
            <div className="text-center">
                <h1 className="text-3xl my-4 font-semibold nhitec-red">A propos</h1>
                <p className="text-lg text-gray-700">
                    Cette application utilise Inertia.js et React coté frontend, avec Laravel coté back.
                </p>
            </div>

            <div className="mt-6 rounded-md border p-4 bg-grey-50">
                <h2 className="text-xl font-semibold mb-2">Obectif du tuto</h2>
                <p className="text-gray-700">
                    Montrer très simplement comment structurer des pages et écrire un peu de HTML/CSS sans complexifier.
                </p>
            </div>
            <div className="text-center mt-6">
                <a className="rounded-md border p-1 bg-gray-50 text-grey-500" href="/">Retour à l'accueil</a>
            </div>
        </main>
    );
}