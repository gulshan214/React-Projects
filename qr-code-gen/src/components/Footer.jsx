import React from 'react'

function Footer() {
    return (
        <footer className="w-full bg-white border-t border-gray-200 mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} QR Code Generator. Made by Gulshan Yadav.
        </div>
        </footer>
        );
}

export default Footer