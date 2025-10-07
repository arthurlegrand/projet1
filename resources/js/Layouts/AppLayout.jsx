import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import { Link, usePage } from "@inertiajs/react";
import Toast from "./Toast";

export default function AppLayout({ children, auth }) {
    const { component, props} = usePage();
    const { user } = props;
    const isActive = (name) => component === name;

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white border-b">
                <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
                    <Link href="/" className="font-semibold text-lg nhitec-red">
                        Tuto Laravel
                    </Link>
                    <div className="flex items-center gap-3">
                        {user && (
                            <>
                                <span className="text-sm text-gray-600">{auth.user.name}</span>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="text-sm nhitec-red hover:underline"
                                >
                                    Déconnexion
                                </Link>
                            </>
                        )}
                    </div>
                </div>
                <nav className="bg-gray-50">
                    <div className="mx-auto max-w-5xl px-2 py-1 space-y-1 sm:flex sm:space-y-0 sm:space-x-2">
                        <ResponsiveNavLink className="nhitec-red" href={route('Index')} active={isActive('Index')}>
                            Accueil
                        </ResponsiveNavLink>
                        <ResponsiveNavLink className="nhitec-red" href={route('About')} active={isActive('About')}>
                            A propos
                        </ResponsiveNavLink>
                        <ResponsiveNavLink className="nhitec-red" href={route('Services')} active={isActive('Services')}>
                            Services
                        </ResponsiveNavLink>
                    </div>
                </nav>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-6">
                <Toast />
                {children}
            </main>
        </div>
    );
}