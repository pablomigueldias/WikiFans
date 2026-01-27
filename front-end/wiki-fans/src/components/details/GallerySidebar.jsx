import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const GallerySidebar = ({ gallery, onImageClick }) => {
    const { t } = useLanguage();

    return (
        <motion.div 
            initial={{ x: 50, opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }} 
            transition={{ delay: 0.4 }} 
            className="lg:col-span-3"
        >
            <div className="sticky top-8 bg-surface/40 border border-border rounded-xl p-4 backdrop-blur-sm">
                <h3 className="flex items-center justify-between text-sm font-bold text-text-muted uppercase tracking-widest mb-4 border-b border-border pb-2">
                    <span>{t.gallery}</span> <Camera className="w-4 h-4" />
                </h3>
                
                <div className="grid grid-cols-2 gap-2 max-h-150 overflow-y-auto pr-1 custom-scrollbar">
                    {gallery.length > 0 ? gallery.map((imgUrl, idx) => (
                        <div
                            key={idx}
                            onClick={() => onImageClick(idx)}
                            className="aspect-square rounded-lg overflow-hidden border border-border relative group cursor-pointer"
                        >
                            <img src={imgUrl} alt="Galeria" className="w-full h-full object-cover group-hover:scale-110 transition-transform opacity-70 group-hover:opacity-100" loading="lazy" />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Camera className="text-primary w-6 h-6" />
                            </div>
                        </div>
                    )) : <div className="col-span-2 text-center text-text-muted text-xs py-10">{t.noData}</div>}
                </div>
                <div className="mt-3 text-center text-[10px] font-mono text-text-muted">{gallery.length} {t.files}</div>
            </div>
        </motion.div>
    );
};

export default GallerySidebar;