from fastapi import FastAPI
from typing import List, Optional


app = FastAPI(
    title='Wiki Fans API',
    description='API para informações sobre personagens da série the big bang theory',
    version='0.1.0'
)

fake_db = [
    {
        "id": 1,
        "nome": "Walter White",
        "historia": "Professor de química que vira produtor de metanfetamina.",
        "imagem": "https://url-da-imagem.com/walter.jpg"
    },
    {
        "id": 2,
        "nome": "Jesse Pinkman",
        "historia": "Ex-aluno que vira parceiro de crime.",
        "imagem": "https://url-da-imagem.com/jesse.jpg"
    }
]

@app.get('/')
def read_root():
    return {"message": "Welcome to the Breaking Bad API"}

@app.get('/characters')
def listar_personagens():
    return fake_db

@app.get('/characters/{character_id}')
def obter_personagem(character_id: int):
    for character in fake_db:
        if character['id'] == character_id:
            return character
    return {"error": "Character not found"}