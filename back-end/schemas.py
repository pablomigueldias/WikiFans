from pydantic import BaseModel
from typing import Optional

class PersonagemBase(BaseModel):
    name: str
    bio: str
    image_url: str
    occupation: Optional[str] = "Desconhecido"
    wiki_link: Optional[str] = None
    
    nicknames: Optional[str] = "Nenhum"
    family: Optional[str] = "Desconhecida"
    relationships: Optional[str] = "Nenhum"
    education: Optional[str] = "Não informado"

class PersonagemCreate(PersonagemBase):
    pass

class Personagem(PersonagemBase):
    id: int

    class Config:
        from_attributes = True