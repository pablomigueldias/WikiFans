import React from 'react';
import { Linkedin, Instagram, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full bg-gray-950 border-t border-gray-800 mt-auto">

            <div className="w-full h-1 bg-linear-to-r from-red-600 via-yellow-500 to-blue-600 opacity-30"></div>

            <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

                <div className="text-center md:text-left">
                    <p className="text-gray-400 text-sm font-mono">
                        &copy; {new Date().getFullYear()} Developed by
                        <span className="text-yellow-400 font-bold ml-1 hover:text-yellow-300 transition-colors cursor-pointer">
                            Pablo Ortiz
                        </span>
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                        Feito em React e Python
                    </p>
                </div>


                <div className="flex items-center gap-6">

                    <a
                        href="https://linkedin.com/in/seu-usuario"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative p-2 text-gray-400 hover:text-white transition-colors"
                        aria-label="LinkedIn"
                    >
                        <div className="absolute inset-0 bg-blue-600/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <Linkedin className="w-5 h-5 relative z-10" />
                    </a>

                    <a
                        href="https://instagram.com/seu-usuario"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative p-2 text-gray-400 hover:text-white transition-colors"
                        aria-label="Instagram"
                    >
                        <div className="absolute inset-0 bg-pink-600/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <Instagram className="w-5 h-5 relative z-10" />
                    </a>

                    <a
                        href="https://github.com/seu-usuario"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative p-2 text-gray-400 hover:text-white transition-colors"
                        aria-label="GitHub"
                    >
                        <div className="absolute inset-0 bg-purple-600/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <Github className="w-5 h-5 relative z-10" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;