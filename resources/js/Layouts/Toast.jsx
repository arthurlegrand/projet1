import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Toast() {
    const { props } = usePage();
    const { flash } = props;
    const [visible, setVisible] = useState(true);

    const success = flash?.success;
    const error = flash?.error;

    useEffect(() => {
        setVisible(true);
        if (success || error) {
            const t = setTimeout(() => setVisible(false), 4000);
            return () => clearTimeout(t);
        }
    }, [success, error]);

    if (!visible || (!success && !error)) return null;

    const base = 'mb-4 rounded-md border px-4 py-2 text-sm';
    const kind = success
        ? 'border-green-300 bg-green-50 text-green-700'
        : 'border-red-300 bg-red-50 text-red-700';

    return (
        <div className={` ${base} ${kind} `}>
            <div className="flex items-start justify-between gap-4">
                <div>
                    {success && <span>{success}</span>}
                    {error && <span>{error}</span>}
                </div>
                <button
                    type='button'
                        className='text-xs underline'
                        onClick={() => setVisible(false)}
                >
                    Fermer
                </button>
            </div>
        </div>
    );
}
