from sqlalchemy import Column, Integer, String
from database import Base

class Personagem(Base):
    __tablename__ = "personagens"
    
    id= Column(Integer, primary_key=True, index=True)
    nome = Column(String, index=True)
    historia = Column(String)
    sonhos = Column(String)
    idade = Column(String)
    imagem = Column(String)