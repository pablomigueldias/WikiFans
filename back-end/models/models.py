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
    
    nicknames = Column(Text)
    family = Column(Text)
    relationships = Column(Text)
    education = Column(Text)