import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft, Atom, Briefcase, Heart,
    Users, ExternalLink, Brain, Lightbulb,
    Camera, Database
} from 'lucide-react';
import api from '../services/api';

// IMPORTAR O NOVO COMPONENTE
import GalleryModal from '../components/GalleryModal';

const Detalhes = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [personagem, setPersonagem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bio');

    // O estado continua aqui, pois é a Página que diz SE o modal abre ou não
    const [selectedImgIndex, setSelectedImgIndex] = useState(null);

    useEffect(() => {
        api.get(`/personagens/${id}`)
            .then(response => {
                setPersonagem(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Erro ao carregar:", error);
                setLoading(false);
            });
    }, [id]);

    const safeList = (data) => {
        if (!data) return [];
        if (Array.isArray(data)) return data;
        if (typeof data === 'string') {
            const text = data.trim();
            if (text.startsWith('[') && text.endsWith(']')) {
                try {
                    const jsonFixed = text.replace(/'/g, '"');
                    return JSON.parse(jsonFixed);
                } catch (e) {
                    return text.replace(/[\[\]"]/g, '').split(',').map(s => s.trim());
                }
            }
            if (text.includes('\n')) return text.split('\n').filter(s => s.trim());
            if (text.includes(';')) return text.split(';').filter(s => s.trim());
            return [text];
        }
        return [];
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center text-blue-400 font-mono">
                <Atom className="w-20 h-20 animate-spin-slow mb-4" />
                <p className="animate-pulse">Sincronizando dados...</p>
            </div>
        );
    }

    if (!personagem) return <div className="text-white p-10">Personagem não encontrado.</div>;

    const gallery = safeList(personagem.gallery);
    const personality = safeList(personagem.personality);
    const trivia = safeList(personagem.trivia);
    const occupationList = safeList(personagem.occupation);
    const nicknamesList = safeList(personagem.nicknames);
    const familyList = safeList(personagem.family);
    const relationshipsList = safeList(personagem.relationships);

    return (
        <div
            className="min-h-screen text-gray-100 p-4 md:p-8 font-sans overflow-x-hidden"
            style={{ background: "radial-gradient(circle at center, #111827 0%, #000000 100%)" }}
        >
            {/* --- USANDO O COMPONENTE NOVO (LIMPO E ELEGANTE) --- */}
            <GalleryModal
                gallery={gallery}
                selectedIndex={selectedImgIndex}
                setSelectedIndex={setSelectedImgIndex}
                onClose={() => setSelectedImgIndex(null)}
            />

            <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 mb-8 group"
            >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-mono text-sm tracking-widest">VOLTAR</span>
            </motion.button>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

                <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="lg:col-span-3 space-y-6">
                    <div className="bg-gray-900/60 backdrop-blur-md border border-gray-700 rounded-2xl overflow-hidden p-3 shadow-2xl relative group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-scan"></div>
                        <div className="aspect-3/4 rounded-xl overflow-hidden relative">
                            <img src={personagem.image_url} alt={personagem.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black via-black/80 to-transparent p-4 pt-10">
                                <span className="block text-xs font-mono text-yellow-500 mb-1">ID CARD</span>
                                <span className="text-white font-bold tracking-wider text-sm">#{String(personagem.id).toUpperCase()}</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-5 space-y-4">
                        <div>
                            <h3 className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">
                                <Briefcase className="w-4 h-4" /> Ocupação
                            </h3>
                            <ul className="space-y-1">
                                {occupationList.map((job, i) => (
                                    <li key={i} className="text-sm text-gray-300 border-l-2 border-gray-700 pl-2">{job}</li>
                                ))}
                            </ul>
                        </div>
                        {nicknamesList.length > 0 && (
                            <div>
                                <h3 className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">
                                    <Database className="w-4 h-4" /> Codinomes
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {nicknamesList.slice(0, 8).map((nick, index) => (
                                        <span key={index} className="text-[10px] bg-gray-800 border border-gray-700 px-2 py-1 rounded text-gray-400">
                                            {nick}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>

                <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="lg:col-span-6 space-y-6">
                
                    <div className="border-b border-gray-800 pb-4 mb-6">
                        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-white via-gray-200 to-gray-500 mb-2 font-mono">
                            {personagem.name}
                        </h1>
                        {personagem.wiki_link && (
                            <a href={personagem.wiki_link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold text-yellow-500 hover:text-yellow-300">
                                <ExternalLink className="w-3 h-3" /> WIKI ORIGINAL
                            </a>
                        )}
                    </div>

                    <div className="flex gap-2 border-b border-gray-800 pb-1 overflow-x-auto">
                        {[
                            { id: 'bio', label: 'Biografia', icon: Atom },
                            { id: 'personality', label: 'Psicologia', icon: Brain },
                            { id: 'trivia', label: 'Curiosidades', icon: Lightbulb },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-gray-800 text-white border-b-2 border-yellow-500' : 'text-gray-500 hover:text-gray-300'
                                    }`}
                            >
                                <tab.icon className="w-4 h-4" /> {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-gray-900/30 rounded-b-xl p-6 border border-gray-800 border-t-0 min-h-75">
                        {activeTab === 'bio' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <p className="text-gray-300 leading-relaxed text-sm md:text-base text-justify whitespace-pre-line mb-8">
                                    {personagem.bio || "Dados não disponíveis."}
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                    <div className="space-y-3">
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-blue-400 uppercase border-b border-gray-800 pb-2">
                                            <Users className="w-4 h-4" /> Família
                                        </h4>
                                        <ul className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar pr-2">
                                            {familyList.map((fam, idx) => (
                                                <li key={idx} className="text-xs text-gray-400 flex items-start gap-2">
                                                    <span className="w-1 h-1 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                                                    {fam}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="space-y-3">
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-red-400 uppercase border-b border-gray-800 pb-2">
                                            <Heart className="w-4 h-4" /> Relacionamentos
                                        </h4>
                                        <ul className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar pr-2">
                                            {relationshipsList.map((rel, idx) => (
                                                <li key={idx} className="text-xs text-gray-400 flex items-start gap-2">
                                                    <span className="w-1 h-1 bg-red-500 rounded-full mt-1.5 shrink-0"></span>
                                                    {rel}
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
                                    <div key={idx} className="flex gap-4 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                                        <Brain className="w-5 h-5 text-purple-500 shrink-0 mt-1" />
                                        <p className="text-sm text-gray-300">{trait}</p>
                                    </div>
                                )) : <p className="text-gray-500">Sem análise psicológica.</p>}
                            </motion.div>
                        )}

                        {activeTab === 'trivia' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <ul className="space-y-3">
                                    {trivia.length > 0 ? trivia.map((fact, idx) => (
                                        <li key={idx} className="flex gap-3 text-sm text-gray-300 group">
                                            <Lightbulb className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                                            <span>{fact}</span>
                                        </li>
                                    )) : <p className="text-gray-500">Sem curiosidades.</p>}
                                </ul>
                            </motion.div>
                        )}
                    </div>
                </motion.div>

                <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="lg:col-span-3">
                    <div className="sticky top-8 bg-black/40 border border-gray-800 rounded-xl p-4 backdrop-blur-sm">
                        <h3 className="flex items-center justify-between text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 border-b border-gray-800 pb-2">
                            <span>Galeria</span> <Camera className="w-4 h-4" />
                        </h3>
                        
                        <div className="grid grid-cols-2 gap-2 max-h-150 overflow-y-auto pr-1 custom-scrollbar">
                            {gallery.length > 0 ? gallery.map((imgUrl, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedImgIndex(idx)}
                                    className="aspect-square rounded-lg overflow-hidden border border-gray-800 relative group cursor-pointer"
                                >
                                    <img src={imgUrl} alt="Galeria" className="w-full h-full object-cover group-hover:scale-110 transition-transform opacity-70 group-hover:opacity-100" loading="lazy" />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Camera className="text-yellow-400 w-6 h-6" />
                                    </div>
                                </div>
                            )) : <div className="col-span-2 text-center text-gray-600 text-xs py-10">Sem imagens extras.</div>}
                        </div>
                        <div className="mt-3 text-center text-[10px] font-mono text-gray-600">{gallery.length} ARQUIVOS</div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Detalhes;