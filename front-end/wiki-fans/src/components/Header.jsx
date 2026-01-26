import React from 'react';
import { Search, Atom } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../img/logo.png';

import { useSearch } from '../contexts/SearchContext';

const Header = () => {
    const { searchQuery, setSearchQuery } = useSearch();

    return (
        <header className="sticky top-0 z-50 w-full">
            <div className="bg-gray-900/95 backdrop-blur-sm text-white shadow-lg">
                <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">

                    {/* LOGO */}
                    <Link to="/" className="group flex items-center gap-3 transition-transform hover:scale-105">
                        <div className="relative">
                            <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
                            <img src={logo} alt="WikiBang" className="relative h-12 w-auto object-contain z-10" />
                        </div>
                        <div className="flex flex-col">
                            <h2 className="text-2xl font-bold tracking-wider font-mono text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-red-500">
                                WIKIBANG
                            </h2>
                            <span className="text-xs text-gray-400 tracking-[0.2em] uppercase font-bold">
                                Theory Fan Base
                            </span>
                        </div>
                    </Link>

                    <div className="relative w-full md:w-96 group">
                        <div className="absolute -inset-0.5 bg-linear-to-r from-red-500 to-yellow-500 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
                        <div className="relative flex items-center bg-gray-800 rounded-full border border-gray-700 focus-within:border-yellow-500 transition-colors">
                            <Search className="w-5 h-5 text-gray-400 ml-4" />
                            <input
                                type="text"
                                placeholder="Pesquisar personagem..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-transparent text-white px-4 py-2 outline-none placeholder-gray-500 text-sm font-mono"
                            />
                            <div className="pr-3">
                                <Atom className="w-5 h-5 text-blue-400 animate-spin-slow" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="h-2 w-full" style={{ background: 'repeating-linear-gradient(45deg, #FACC15, #FACC15 10px, #000 10px, #000 20px)' }}></div>
        </header>
    )
}

export default Header