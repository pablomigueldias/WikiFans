import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../contexts/LanguageContext';

import LoadingScreen from '../components/details/LoadingScreen';
import GalleryModal from '../components/GalleryModal';
import InfoSidebar from '../components/details/InfoSidebar';
import TabSystem from '../components/details/TabSystem';
import GallerySidebar from '../components/details/GallerySidebar';

const Detalhes = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { language, t } = useLanguage();

    const [personagem, setPersonagem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImgIndex, setSelectedImgIndex] = useState(null);

    useEffect(() => {
        api.get(`/personagens/${id}`)
            .then(response => {
                setPersonagem(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Erro:", error);
                setLoading(false);
            });
    }, [id]);

    const getTranslated = (field, isList = false) => {
        if (!personagem) return isList ? [] : "";
        const ptValue = personagem[`${field}_pt`];
        const hasPt = ptValue && (Array.isArray(ptValue) ? ptValue.length > 0 : ptValue.trim() !== "");
        if (language === 'pt' && hasPt) return ptValue;
        return personagem[`${field}_en`] || (isList ? [] : t.noData);
    };

    if (loading) return <LoadingScreen />;
    if (!personagem) return <div className="text-white p-10 text-center">{t.noResults}</div>;

    // Prepara dados
    const gallery = personagem.gallery || [];
    const bioText = getTranslated('bio');
    const occupationList = getTranslated('occupation', true);
    const nicknamesList = getTranslated('nicknames', true);
    const familyList = getTranslated('family', true);
    const relationshipsList = getTranslated('relationships', true);
    const personality = getTranslated('personality', true);
    const trivia = getTranslated('trivia', true);

    return (
        <div className="min-h-screen p-4 md:p-8 font-sans overflow-x-hidden">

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
                className="flex items-center gap-2 text-text-muted hover:text-primary mb-8 group"
            >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-mono text-sm tracking-widest">{t.back}</span>
            </motion.button>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

                <InfoSidebar
                    personagem={personagem}
                    occupationList={occupationList}
                    nicknamesList={nicknamesList}
                />

                <TabSystem
                    personagem={personagem}
                    bioText={bioText}
                    familyList={familyList}
                    relationshipsList={relationshipsList}
                    personality={personality}
                    trivia={trivia}
                />

                <GallerySidebar
                    gallery={gallery}
                    onImageClick={setSelectedImgIndex}
                />
            </div>
        </div>
    );
};

export default Detalhes;