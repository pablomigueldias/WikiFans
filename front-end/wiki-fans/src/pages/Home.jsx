import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Atom, FlaskConical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api.js';
import banner from '../img/banner.png';
import { useSearch } from '../contexts/SearchContext';

const Home = () => {
    const [personagens, setPersonagens] = useState([]);
    const [loading, setLoading] = useState(true);
    const { searchQuery } = useSearch();

    useEffect(() => {
        api.get('/personagens')
            .then(response => {
                setPersonagens(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Erro ao buscar personagens:', error);
                setLoading(false);
            })
    }, []);

    const personagensFiltrados = personagens.filter(personagem => {
        if (!searchQuery) return true;
        return personagem.name.toLowerCase().includes(searchQuery.toLowerCase());
    });

    return (
        <div
            className="min-h-screen text-white p-4 md:p-8"
            style={{
                background: "radial-gradient(ellipse at top, #374151 0%, #111827 50%, #000000 100%)"
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-full max-w-6xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl border border-gray-800 group"
            >
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent z-10 pointer-events-none"></div>
                <img
                    src={banner}
                    alt="The Big Bang Theory Banner"
                    className="w-full h-48 md:h-80 object-cover transform group-hover:scale-105 transition duration-700"
                />
                <div className="absolute bottom-6 left-6 z-20">
                    <motion.h1
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-red-600 drop-shadow-lg"
                    >
                        PERSONAGENS
                    </motion.h1>
                    <p className="text-gray-200 text-sm md:text-base mt-2 font-mono bg-black/50 p-1 px-2 rounded inline-block">
                        // DATABASE_ACCESS: GRANTED
                    </p>
                </div>
            </motion.div>

            {loading ? (
                <div className="flex flex-col justify-center items-center h-64 gap-4">
                    <Atom className="w-16 h-16 text-blue-500 animate-spin-slow" />
                    <p className="font-mono text-blue-300 animate-pulse">Carregando dados moleculares...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">

                    <AnimatePresence>
                        {personagensFiltrados.length > 0 ? (
                            personagensFiltrados.map(personagem => (
                                <motion.div
                                    key={personagem.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Link
                                        to={`/personagem/${personagem.id}`}
                                        className="group relative block bg-gray-900/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.2)] hover:-translate-y-2"
                                    >
                                        <div className="h-72 overflow-hidden relative">
                                            <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-transparent to-transparent z-10 opacity-80" />

                                            {personagem.image_url ? (
                                                <img
                                                    src={personagem.image_url}
                                                    alt={personagem.name}
                                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gray-800">
                                                    <FlaskConical className="w-12 h-12 text-gray-600" />
                                                </div>
                                            )}

                                            <div className="absolute top-3 right-3 z-20">
                                                <span className="bg-black/70 backdrop-blur text-xs font-bold px-2 py-1 rounded text-yellow-400 border border-yellow-500/30">
                                                    #{personagem.id}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-5 relative z-20 -mt-12">
                                            <h2 className="text-2xl font-bold mb-1 text-white group-hover:text-yellow-400 transition-colors drop-shadow-md">
                                                {personagem.name}
                                            </h2>
                                            <div className="h-0.5 w-10 bg-red-600 mb-3 group-hover:w-full transition-all duration-500"></div>
                                            <p className="text-gray-400 text-sm line-clamp-3 font-sans leading-relaxed">
                                                {personagem.bio || "Dados indisponíveis."}
                                            </p>
                                            <div className="mt-4 flex items-center text-blue-400 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                                ACESSAR ARQUIVO ➜
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full text-center py-20 opacity-50"
                            >
                                <Atom className="w-16 h-16 mx-auto mb-4 text-gray-600 animate-pulse" />
                                <p className="text-xl font-mono text-gray-400">Nenhum sujeito encontrado.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}

export default Home;