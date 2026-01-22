from pydantic import BaseModel

class PersonagemBase(BaseModel):
    id: int
    nome: str
    historia: str
    sonhos: str


class PersonagemCreate(PersonagemBase):
    pass


class Personagem(PersonagemBase):
    id: int
    class Config:
        from_attributes = True