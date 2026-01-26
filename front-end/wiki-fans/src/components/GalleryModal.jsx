import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const GalleryModal = ({ gallery, selectedIndex, setSelectedIndex, onClose }) => {

    // Lógica de Próximo (agora vive aqui dentro)
    const nextImage = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
    };

    // Lógica de Anterior (agora vive aqui dentro)
    const prevImage = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
    };

    return (
        <AnimatePresence>
            {selectedIndex !== null && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
                >
                    {/* Botão Fechar */}
                    <button onClick={onClose} className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors">
                        <X className="w-8 h-8" />
                    </button>

                    {/* Botão Anterior */}
                    <button onClick={prevImage} className="absolute left-2 md:left-5 text-white/50 hover:text-yellow-400 transition-colors p-2 hover:bg-white/10 rounded-full">
                        <ChevronLeft className="w-10 h-10" />
                    </button>

                    {/* Imagem Grande */}
                    <motion.img
                        key={selectedIndex}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        src={gallery[selectedIndex]}
                        alt="Zoom"
                        className="w-auto h-auto object-contain rounded-lg shadow-2xl border border-gray-800"
                        onClick={(e) => e.stopPropagation()}
                    />

                    {/* Botão Próximo */}
                    <button onClick={nextImage} className="absolute right-2 md:right-5 text-white/50 hover:text-yellow-400 transition-colors p-2 hover:bg-white/10 rounded-full">
                        <ChevronRight className="w-10 h-10" />
                    </button>

                    {/* Contador */}
                    <div className="absolute bottom-5 text-gray-500 font-mono text-sm">
                        ARQUIVO {selectedIndex + 1} / {gallery.length}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default GalleryModal;