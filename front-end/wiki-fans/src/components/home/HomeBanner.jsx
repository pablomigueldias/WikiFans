import React from 'react';
import { motion } from 'framer-motion';
import banner from '../../img/banner.png';
import { useLanguage } from '../../contexts/LanguageContext';

const HomeBanner = () => {
    const { t } = useLanguage();

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-6xl mx-auto mb-8 md:mb-12 rounded-2xl overflow-hidden shadow-2xl border border-border group"
        >
            <div className="absolute inset-0 bg-linear-to-t from-background/90 to-transparent z-10 pointer-events-none"></div>
            <img src={banner} alt="Banner" className="w-full h-40 md:h-80 object-cover transform group-hover:scale-105 transition duration-700" />
            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-20">
                <motion.h1
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-2xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary drop-shadow-lg"
                >
                    {t.homeTitle}
                </motion.h1>
                <p className="text-text-main text-[10px] md:text-base mt-2 font-mono bg-black/60 backdrop-blur-sm p-1 px-2 rounded inline-block border border-border">
                    // {t.dbAccess}
                </p>
            </div>
        </motion.div>
    );
};

export default HomeBanner;