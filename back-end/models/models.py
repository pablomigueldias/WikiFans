from sqlalchemy import Column, Integer, String, Text, JSON
from database import Base


class Personagem(Base):
    __tablename__ = "personagens"

    id = Column(Integer, primary_key=True, index=True)
    # ID legível (ex: sheldon_cooper)
    slug = Column(String, unique=True, index=True)
    name = Column(String)
    image_url = Column(String)
    wiki_link = Column(String)

    # --- INGLES (Campos que vêm do seu JSON) ---
    bio_en = Column(Text)
    occupation_en = Column(JSON)
    nicknames_en = Column(JSON)
    personality_en = Column(JSON)
    trivia_en = Column(JSON)
    family_en = Column(JSON)
    relationships_en = Column(JSON)
    # <--- O ERRO ESTAVA AQUI (Faltava essa coluna)
    education_en = Column(JSON)

    # --- PORTUGUES (Campos para tradução futura) ---
    bio_pt = Column(Text, nullable=True)
    occupation_pt = Column(JSON, nullable=True)
    nicknames_pt = Column(JSON, nullable=True)
    personality_pt = Column(JSON, nullable=True)
    trivia_pt = Column(JSON, nullable=True)
    family_pt = Column(JSON, nullable=True)
    relationships_pt = Column(JSON, nullable=True)
    education_pt = Column(JSON, nullable=True)  # <--- Adicionado também

    # --- COMUM ---
    gallery = Column(JSON)
