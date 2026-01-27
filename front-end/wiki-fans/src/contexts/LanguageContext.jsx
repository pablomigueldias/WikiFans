import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const translations = {
    pt: {
 
        searchPlaceholder: "Pesquisar personagem...",
        subtitle: "Theory Fan Base",

        homeTitle: "PERSONAGENS",
        dbAccess: "ACESSO AO BANCO DE DADOS: CONCEDIDO",
        loading: "Carregando dados moleculares...",
        noResults: "Nenhum sujeito encontrado.",
        accessFile: "ACESSAR ARQUIVO ➜",
        idCard: "CARTÃO DE ID",

        back: "VOLTAR",
        occupation: "Ocupação",
        nicknames: "Codinomes",
        wikiOriginal: "WIKI ORIGINAL",
        bio: "Biografia",
        psychology: "Psicologia",
        trivia: "Curiosidades",
        family: "Família",
        relationships: "Relacionamentos",
        gallery: "Galeria",
        files: "ARQUIVOS",
        noData: "Dados não disponíveis.",

        close: "Fechar"
    },
    en: {
        searchPlaceholder: "Search character...",
        subtitle: "Theory Fan Base",

        homeTitle: "CHARACTERS",
        dbAccess: "DATABASE_ACCESS: GRANTED",
        loading: "Loading molecular data...",
        noResults: "No subject found.",
        accessFile: "ACCESS FILE ➜",
        idCard: "ID CARD",

        back: "BACK",
        occupation: "Occupation",
        nicknames: "Nicknames",
        wikiOriginal: "ORIGINAL WIKI",
        bio: "Biography",
        psychology: "Psychology",
        trivia: "Trivia",
        family: "Family",
        relationships: "Relationships",
        gallery: "Gallery",
        files: "FILES",
        noData: "Data not available.",

        close: "Close"
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('pt');

    const toggleLanguage = (lang) => {
        setLanguage(lang);
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);