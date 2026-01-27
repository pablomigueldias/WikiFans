import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const GalleryModal = ({ gallery, selectedIndex, setSelectedIndex, onClose }) => {
    const { t } = useLanguage();

    if (selectedIndex === null) return null;

    const handleNext = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev + 1) % gallery.length);
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 z-60 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-primary transition-colors z-50 p-2"
                >
                    <X className="w-8 h-8" />
                    <span className="sr-only">{t.close}</span>
                </button>

                <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center">
                    <img
                        src={gallery[selectedIndex]}
                        alt="Gallery Fullscreen"
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-border"
                        onClick={(e) => e.stopPropagation()}
                    />

                    {gallery.length > 1 && (
                        <>
                            <button
                                onClick={handlePrev}
                                className="absolute left-2 md:-left-12 p-2 bg-surface/50 hover:bg-primary text-white hover:text-black rounded-full transition-all backdrop-blur-sm"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={handleNext}
                                className="absolute right-2 md:-right-12 p-2 bg-surface/50 hover:bg-primary text-white hover:text-black rounded-full transition-all backdrop-blur-sm"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </>
                    )}
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-text-muted font-mono text-sm">
                    {selectedIndex + 1} / {gallery.length}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default GalleryModal;