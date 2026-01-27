import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlaskConical } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const CharacterCard = ({ personagem }) => {
    const { t, language } = useLanguage();

    const bioText = (language === 'pt' && personagem.bio_pt)
        ? personagem.bio_pt
        : (personagem.bio_en || "Data not available.");

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3 }}
            className="h-full"
        >
            <Link
                to={`/personagem/${personagem.id}`}
                className="group relative flex flex-col h-full bg-surface/60 backdrop-blur-sm rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--color-primary),0.2)] hover:-translate-y-2"
            >
                <div className="h-64 md:h-72 overflow-hidden relative shrink-0">
                    <div className="absolute inset-0 bg-linear-t from-surface via-transparent to-transparent z-10 opacity-80" />
                    {personagem.image_url ? (
                        <img src={personagem.image_url} alt={personagem.name} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-surface">
                            <FlaskConical className="w-12 h-12 text-text-muted" />
                        </div>
                    )}
                    <div className="absolute top-3 right-3 z-20">
                        <span className="bg-black/70 backdrop-blur text-xs font-bold px-2 py-1 rounded text-primary border border-primary/30">
                            #{personagem.id}
                        </span>
                    </div>
                </div>

                <div className="p-5 flex flex-col grow relative z-20 -mt-12">
                    <h2 className="text-xl md:text-2xl font-bold mb-1 text-text-main group-hover:text-primary transition-colors drop-shadow-md">
                        {personagem.name}
                    </h2>
                    <div className="h-0.5 w-10 bg-secondary mb-3 group-hover:w-full transition-all duration-500"></div>
                    <p className="text-text-muted text-sm line-clamp-3 font-sans leading-relaxed grow">
                        {bioText}
                    </p>
                    <div className="mt-4 flex items-center text-accent text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                        {t.accessFile}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default CharacterCard;