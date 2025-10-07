export default function Services({ title, services }) {
    return (
        <main className="max-w-3xl mx-auto p-6">
            <div className="text-center">
                <h1 className="text-3xl my-4 font-semibold nhitec-red">{title}</h1>
            </div>

            <div className="rounded-md border p-4 bg-white">
                <ul className="list-disc pl-6 space-y-1">
                    {services.map((service, index) => (
                        <li className="text-lg text-gray-700" key={index}>{service}</li>
                    ))}
                </ul>
            </div>

            <div className="text-center mt-6">
                <a className="rounded-md border p-1 bg-gray-50 text-grey-500" href="/">Retour à l'accueil</a>
            </div>
        </main>
    );
}