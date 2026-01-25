from pydantic import BaseModel
from typing import Optional

class PersonagemBase(BaseModel):
    name: str
    bio: str
    image_url: str
    wiki_link: Optional[str] = None

    occupation: Optional[str] = "Desconhecido"
    nicknames: Optional[str] = "Nenhum"
    family: Optional[str] = "Desconhecida"
    relationships: Optional[str] = "Nenhum"
    education: Optional[str] = "Não informado"

    personality: Optional[str] = None
    trivia: Optional[str] = None
    gallery: Optional[str] = None


class PersonagemCreate(PersonagemBase):
    pass


class Personagem(PersonagemBase):
    id: int

    class Config:
        from_attributes = True
