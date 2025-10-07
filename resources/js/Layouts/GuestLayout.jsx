import React from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, Head } from '@inertiajs/react';

export default function GuestLayout({ children, title }) {
    return (
        <>
            {title ? <Head title={title} /> : null}
            <div
                className='w-full flex flex-col items-center justify-start'
                style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}
            >
            <img src="/logo_nhitec.png" alt="Logo" className="mb-4 mt-20 w-50 h-32 mx-auto" />
            
                <div className='my-6 text-4xl font-semibold nhitec-red'>
                    {title}
                </div>

                <div className="w-full sm:max-w-md mt-6 px-6 py-4 bg-white shadow-md overflow-hidden sm:rounded-lg">
                    {children}
                </div>
            </div>
        </>
    );
}
