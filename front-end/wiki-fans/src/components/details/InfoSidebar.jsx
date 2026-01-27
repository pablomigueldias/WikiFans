import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Database } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const InfoSidebar = ({ personagem, occupationList, nicknamesList }) => {
    const { t } = useLanguage();

    return (
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="lg:col-span-3 space-y-6">
            
            <div className="bg-surface/60 backdrop-blur-md border border-border rounded-2xl overflow-hidden p-3 shadow-2xl relative group">
                <div className="absolute top-0 left-0 w-full h-1 bg-accent/50 shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-scan"></div>
                <div className="aspect-3/4 rounded-xl overflow-hidden relative">
                    <img src={personagem.image_url} alt={personagem.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black via-black/80 to-transparent p-4 pt-10">
                        <span className="block text-xs font-mono text-primary mb-1">{t.idCard}</span>
                        <span className="text-text-main font-bold tracking-wider text-sm">#{String(personagem.id).toUpperCase()}</span>
                    </div>
                </div>
            </div>
            
            <div className="bg-surface/40 border border-border rounded-xl p-5 space-y-4">
                <div>
                    <h3 className="flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider mb-2">
                        <Briefcase className="w-4 h-4" /> {t.occupation}
                    </h3>
                    <ul className="space-y-1">
                        {occupationList.map((job, i) => (
                            <li key={i} className="text-sm text-text-muted border-l-2 border-border pl-2">{job}</li>
                        ))}
                    </ul>
                </div>
                {nicknamesList.length > 0 && (
                    <div>
                        <h3 className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider mb-2">
                            <Database className="w-4 h-4" /> {t.nicknames}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {nicknamesList.slice(0, 8).map((nick, index) => (
                                <span key={index} className="text-[10px] bg-surface border border-border px-2 py-1 rounded text-text-muted">
                                    {nick}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default InfoSidebar;