import React from 'react'

function Header() {
    return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-3">
                <a href="#" className="flex items-center gap-2" aria-label="Homepage">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-bold">QR</span>
                    <span className="text-lg font-semibold">Code Generator</span>
                </a>
            </div>
        </nav>
    </header>
    );
    }

export default Header

