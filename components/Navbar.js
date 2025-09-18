'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {

    const pathname = usePathname();
    const navigationTabs = [
        { 
            name: 'Dashboard', 
            href: '/', 
            icon: <img src='/icons/home.svg' className="w-5 h-5" />
        },
        { 
            name: 'Equipment', 
            href: '/equipment', 
            icon: <img src="/icons/equipment.svg" className="w-5 h-5" />
        },
        // { 
        //     name: 'Checkouts', 
        //     href: '/checkout', 
        //     icon: <img src='/icons/checkout.svg' className="w-5 h-5" />
        // },
        { 
            name: 'Profile', 
            href: '/profile', 
            icon: <img src='/icons/profile.svg' className="w-5 h-5" />
        }
    ];

    return (
        <div className = "fixed left-0 top-0 h-full w-64 bg-gray-900 text-white">

            <div className= "p-6 border-b border-gray-700">
                <h1 className= "text-xl font-bold">Brown Motion Pictures</h1>
                <p className= "text-gray-400 text-sm">Checkout Website</p>
            </div>

            <nav className = "mt-6">
                {navigationTabs.map((item) => {
                    const active = pathname === item.href;
                    return (
                        <Link
                        key = {item.name}
                        href = {item.href}
                        className = {`flex items-center text-sm transition-colors ${
                            active
                                ? 'bg-blue-600 text-white border-r-2 border-blue-400 font-black'
                                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        }`}>
                            <span className = "mr-7 text-lg py-6 px-4">{item.icon}</span>
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className = "absolute bottom-0 left-0 right-0 p-6 border-t border-gray-700">
                <div className = "text-sm text-gray-400 mb-2">Welcome, Student!</div>
                <button className = "w-full py-2 px-4 bg-blue-300 hover:bg-red-200 rounded text-sm transition-colors">
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Navbar;