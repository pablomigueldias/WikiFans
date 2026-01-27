from pydantic import BaseModel
from typing import List, Optional, Union


class PersonagemBase(BaseModel):
    name: str
    slug: str
    image_url: Optional[str] = None
    wiki_link: Optional[str] = None
    gallery: Optional[List[str]] = []

    # Inglês
    bio_en: Optional[str] = None
    occupation_en: Optional[List[str]] = []
    nicknames_en: Optional[List[str]] = []
    personality_en: Optional[List[str]] = []
    trivia_en: Optional[List[str]] = []
    family_en: Optional[List[str]] = []
    relationships_en: Optional[List[str]] = []
    education_en: Optional[List[str]] = []

    # Português
    bio_pt: Optional[str] = None
    occupation_pt: Optional[List[str]] = []
    nicknames_pt: Optional[List[str]] = []
    personality_pt: Optional[List[str]] = []
    trivia_pt: Optional[List[str]] = []
    family_pt: Optional[List[str]] = []
    relationships_pt: Optional[List[str]] = []
    education_pt: Optional[List[str]] = []


class PersonagemCreate(PersonagemBase):
    pass


class Personagem(PersonagemBase):
    id: int

    class Config:
        from_attributes = True
