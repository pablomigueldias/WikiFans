import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Atom, Brain, Lightbulb, Users, Heart, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const TabSystem = ({ personagem, bioText, familyList, relationshipsList, personality, trivia }) => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('bio');

    return (
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="lg:col-span-6 space-y-6">

            <div className="border-b border-border pb-4 mb-6">
                <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-text-main via-gray-200 to-gray-500 mb-2 font-mono">
                    {personagem.name}
                </h1>
                {personagem.wiki_link && (
                    <a href={personagem.wiki_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold text-primary hover:text-yellow-300 transition-colors">
                        <ExternalLink className="w-3 h-3" /> {t.wikiOriginal}
                    </a>
                )}
            </div>

            <div className="flex gap-2 border-b border-border pb-1 overflow-x-auto">
                {[
                    { id: 'bio', label: t.bio, icon: Atom },
                    { id: 'personality', label: t.psychology, icon: Brain },
                    { id: 'trivia', label: t.trivia, icon: Lightbulb },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-surface text-text-main border-b-2 border-primary' : 'text-text-muted hover:text-text-main hover:bg-surface/50'}`}
                    >
                        <tab.icon className="w-4 h-4" /> {tab.label}
                    </button>
                ))}
            </div>

            <div className="bg-surface/30 rounded-b-xl p-6 border border-border border-t-0 min-h-75">
                {activeTab === 'bio' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <p className="text-text-muted leading-relaxed text-sm md:text-base text-justify whitespace-pre-line mb-8">
                            {bioText || t.noData}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                            <div className="space-y-3">
                                <h4 className="flex items-center gap-2 text-sm font-bold text-accent uppercase border-b border-border pb-2">
                                    <Users className="w-4 h-4" /> {t.family}
                                </h4>
                                <ul className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar pr-2">
                                    {familyList.map((fam, idx) => (
                                        <li key={idx} className="text-xs text-text-muted flex items-start gap-2">
                                            <span className="w-1 h-1 bg-accent rounded-full mt-1.5 shrink-0"></span>{fam}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="space-y-3">
                                <h4 className="flex items-center gap-2 text-sm font-bold text-secondary uppercase border-b border-border pb-2">
                                    <Heart className="w-4 h-4" /> {t.relationships}
                                </h4>
                                <ul className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar pr-2">
                                    {relationshipsList.map((rel, idx) => (
                                        <li key={idx} className="text-xs text-text-muted flex items-start gap-2">
                                            <span className="w-1 h-1 bg-secondary rounded-full mt-1.5 shrink-0"></span>{rel}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'personality' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                        {personality.length > 0 ? personality.map((trait, idx) => (
                            <div key={idx} className="flex gap-4 p-3 bg-surface/50 rounded-lg border border-border">
                                <Brain className="w-5 h-5 text-purple-500 shrink-0 mt-1" />
                                <p className="text-sm text-text-muted">{trait}</p>
                            </div>
                        )) : <p className="text-text-muted">{t.noData}</p>}
                    </motion.div>
                )}

                {activeTab === 'trivia' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <ul className="space-y-3">
                            {trivia.length > 0 ? trivia.map((fact, idx) => (
                                <li key={idx} className="flex gap-3 text-sm text-text-muted group">
                                    <Lightbulb className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                    <span>{fact}</span>
                                </li>
                            )) : <p className="text-text-muted">{t.noData}</p>}
                        </ul>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default TabSystem;