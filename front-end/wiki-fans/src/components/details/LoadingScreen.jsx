import React from 'react';
import { Atom } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const LoadingScreen = () => {
    const { t } = useLanguage();
    return (
        <div className="min-h-[50vh] flex flex-col justify-center items-center gap-4">
            <Atom className="w-16 h-16 text-accent animate-spin-slow" />
            <p className="font-mono text-accent/80 animate-pulse">{t.loading}</p>
        </div>
    );
};

export default LoadingScreen;