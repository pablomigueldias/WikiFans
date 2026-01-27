import React from 'react';
import { Search, Atom } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../img/logo.png';
import { useSearch } from '../contexts/SearchContext';
import { useLanguage } from '../contexts/LanguageContext';

const Header = () => {
    const { searchQuery, setSearchQuery } = useSearch();
    const { language, toggleLanguage, t } = useLanguage();

    return (
        <header className="sticky top-0 z-50 w-full">
            <div className="bg-surface/95 backdrop-blur-sm shadow-lg border-b border-border">
                <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">

                    {/* LOGO */}
                    <Link to="/" className="group flex items-center gap-3 transition-transform hover:scale-105">
                        <div className="relative">
                            <div className="absolute -inset-1 bg-linear-to-r from-accent to-primary rounded-full blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
                            <img src={logo} alt="WikiBang" className="relative h-10 md:h-12 w-auto object-contain z-10" />
                        </div>
                        <div className="flex flex-col items-center md:items-start">
                            <h2 className="text-xl md:text-2xl font-bold tracking-wider font-mono text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                                WIKIBANG
                            </h2>
                            <span className="text-[10px] md:text-xs text-text-muted tracking-[0.2em] uppercase font-bold">
                                {t.subtitle}
                            </span>
                        </div>
                    </Link>

                    <div className="flex flex-col-reverse md:flex-row items-center gap-4 w-full md:w-auto">

                        <div className="relative w-full md:w-80 group">
                            <div className="absolute -inset-0.5 bg-linear-to-r from-secondary to-primary rounded-full blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
                            <div className="relative flex items-center bg-surface rounded-full border border-border focus-within:border-primary transition-colors">
                                <Search className="w-5 h-5 text-text-muted ml-4" />
                                <input
                                    type="text"
                                    placeholder={t.searchPlaceholder}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-transparent text-text-main px-4 py-2 outline-none placeholder-text-muted text-sm font-mono"
                                />
                                <div className="pr-3">
                                    <Atom className="w-5 h-5 text-accent animate-spin-slow" />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 bg-surface p-1.5 rounded-full border border-border shrink-0">
                            <button
                                onClick={() => toggleLanguage('pt')}
                                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${language === 'pt' ? 'bg-border shadow-inner scale-110 ring-1 ring-green-500' : 'opacity-50 hover:opacity-100'}`}
                            >
                                <span className="text-xl">🇧🇷</span>
                            </button>
                            <button
                                onClick={() => toggleLanguage('en')}
                                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${language === 'en' ? 'bg-border shadow-inner scale-110 ring-1 ring-blue-500' : 'opacity-50 hover:opacity-100'}`}
                            >
                                <span className="text-xl">🇺🇸</span>
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            <div className="h-2 w-full" style={{ background: 'repeating-linear-gradient(45deg, var(--color-primary), var(--color-primary) 10px, #000 10px, #000 20px)' }}></div>
        </header>
    )
}

export default Header;