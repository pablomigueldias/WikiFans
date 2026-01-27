import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Atom } from 'lucide-react';
import api from '../services/api.js';
import { useSearch } from '../contexts/SearchContext';
import { useLanguage } from '../contexts/LanguageContext';


import HomeBanner from '../components/home/HomeBanner';
import CharacterCard from '../components/home/CharacterCard';
import LoadingScreen from '../components/details/LoadingScreen.jsx';

const Home = () => {
    const [personagens, setPersonagens] = useState([]);
    const [loading, setLoading] = useState(true);
    const { searchQuery } = useSearch();
    const { t } = useLanguage();

    useEffect(() => {
        api.get('/personagens')
            .then(response => {
                setPersonagens(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Erro ao buscar:', error);
                setLoading(false);
            })
    }, []);

    const personagensFiltrados = personagens.filter(p => {
        if (!searchQuery) return true;
        return p.name.toLowerCase().includes(searchQuery.toLowerCase());
    });

    return (
        <div className="min-h-screen p-4 md:p-8">

            <HomeBanner />

            {loading ? <LoadingScreen /> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    <AnimatePresence>
                        {personagensFiltrados.length > 0 ? (
                            personagensFiltrados.map(personagem => (
                                <CharacterCard key={personagem.id} personagem={personagem} />
                            ))
                        ) : (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full text-center py-20 opacity-50">
                                <Atom className="w-16 h-16 mx-auto mb-4 text-text-muted animate-pulse" />
                                <p className="text-xl font-mono text-text-muted">{t.noResults}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}

export default Home;