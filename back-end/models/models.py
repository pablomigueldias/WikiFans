from sqlalchemy import Column, Integer, String, Text
from database import Base


class Personagem(Base):
    __tablename__ = "personagens"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)

    bio = Column(Text)
    image_url = Column(String)
    occupation = Column(String)
    wiki_link = Column(String)

    # Listas simples (armazenadas como texto separado por ponto e vírgula)
    nicknames = Column(Text)
    family = Column(Text)
    relationships = Column(Text)
    education = Column(Text)

    # --- NOVAS COLUNAS ---
    # personality e trivia: Textos longos com parágrafos
    personality = Column(Text)
    trivia = Column(Text)

    # gallery: Vai guardar a lista de links em formato JSON string (ex: '["url1", "url2"]')
    gallery = Column(Text)
