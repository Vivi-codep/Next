'use client'

import Link from "next/link"
import { useEffect, useState } from "react"

type NavLink = {
    label: string;
    href: string;
    dropdown?: { label: string; href: string }[];
}

const navLinks: NavLink[] = [
    { label: 'Home', href: '/' },
    { label: 'Loja', href: '/' },
    { label: 'Blog', href: '/' },
    {
        label: 'Produtos',
        href: '/',
        dropdown: [
            { label: 'Pães', href: '/' },
            { label: 'Doces', href: '/' },
            { label: 'Bebidas', href: '/' },
        ],
    },
    { label: 'Fale conosco', href: '/' },
];

export default function BottomNav(){
    const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({})
    const [isFixed, setIsFixed] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsFixed(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const toggleDropdown = (label: string) => {
        setOpenDropdowns((prev) => ({
            ...prev,
            [label]: !prev[label],
        }))
    }

    return (
        <div
            className={`w-full bg-yellow py-5 shadow-sm transition-all duration-500 ${
                isFixed ? 'fixed top-0 left-0 z-50' : ''
            }`}
        >
            <div className="relative flex w-full items-center px-[8%] text-gray-700 lg:px-[16%]">
                
                {/* logo mobile */}
                <Link href="/" className="text-xl font-bold text-black lg:hidden">
                    Granovic<span className="text-yellow-500">Padaria</span>
                </Link>

                {/* logo desktop (opcional) */}
                <Link
                    href="/"
                    className={`text-2xl font-bold text-black hidden lg:block ${
                        isFixed ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    Granovic<span className="text-yellow-500">Padaria</span>
                </Link>

                {/* menu centralizado */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2">
                    <nav className="flex items-center gap-8">
                        {navLinks.map((link) =>
                            link.dropdown ? (
                                <div key={link.label} className="relative">
                                    <button
                                        onClick={() => toggleDropdown(link.label)}
                                        className="font-bold text-black hover:text-yellow-500"
                                    >
                                        {link.label}
                                    </button>

                                    {openDropdowns[link.label] && (
                                        <div className="absolute top-full mt-2 w-40 rounded-md bg-white shadow-lg">
                                            {link.dropdown.map((item) => (
                                                <Link
                                                    key={item.label}
                                                    href={item.href}
                                                    className="block px-4 py-2 text-sm hover:bg-gray-100"
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                             
                            )
                        )}
                    </nav>
                </div>
            </div>
        </div>
    )
}