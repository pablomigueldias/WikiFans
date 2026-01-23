import React, { useEffect, useState } from 'react';
import api from '../services/api.js';
import { Link } from 'react-router-dom';

const Home = () => {
    const [personagens, setPersonagens] = useState([]);

    useEffect(() => {
        // Busca os dados do Python
        api.get('/personagens')
            .then(response => {
                console.log("Dados recebidos:", response.data); // Ajuda a debugar no F12
                setPersonagens(response.data);
            })
            .catch(error => {
                console.error('Erro ao buscar personagens:', error)
            })
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <h1 className="text-4xl font-bold text-center mb-10 text-purple-400">
                Wiki Fans - The Big Bang Theory
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {personagens.map(personagem => (
                    <Link
                        to={`/personagem/${personagem.id}`}
                        key={personagem.id}
                        className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 border border-gray-700 block"
                    >
                        {/* Área da Imagem */}
                        <div className="h-64 bg-gray-700 flex items-center justify-center overflow-hidden">
                            {personagem.image_url ? (
                                <img
                                    src={personagem.image_url}
                                    alt={personagem.name}
                                    className="w-full h-full object-cover object-top"
                                />
                            ) : (
                                <span className="text-4xl">📷</span>
                            )}
                        </div>

                        {/* Área do Texto */}
                        <div className="p-4">
                            {/* ATENÇÃO: Aqui usamos .name e .bio (Inglês) */}
                            <h2 className="text-xl font-bold mb-2 text-purple-300">
                                {personagem.name}
                            </h2>
                            <p className="text-gray-400 text-sm line-clamp-3">
                                {personagem.bio || "Sem biografia disponível."}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Home;