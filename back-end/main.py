from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware

from models import models
import schemas
from database import SessionLocal, engine


models.Base.metadata.create_all(bind=engine)


app = FastAPI(
    title='Wiki Fans API',
    description='API para informações sobre personagens da série the big bang theory',
    version='1.0.0'
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


#@app.post('/personagens', response_model=schemas.Personagem)
#def criar_personagem(personagem: schemas.PersonagemCreate, db: Session = Depends(get_db)):
#    db_personagem = models.Personagem(**personagem.model_dump())
#    db.add(db_personagem)
#    db.commit()
#    db.refresh(db_personagem)
#    return db_personagem


@app.get('/personagens', response_model=List[schemas.Personagem])
def listar_personagem(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Personagem).offset(skip).limit(limit).all()


@app.get('/personagens/{personagem_id}', response_model=schemas.Personagem)
def obter_personagem(personagem_id: int, db: Session = Depends(get_db)):
    personagem = db.query(models.Personagem).filter(
        models.Personagem.id == personagem_id).first()
    if personagem is None:
        raise HTTPException(
            status_code=404, detail="Personagem não encontrado")
    return personagem


#@app.delete('/personagens/{personagem_id}')
#def deletar_personagem(personagem_id: int, db: Session = Depends(get_db)):
#    personagem_encontrado = db.query(models.Personagem).filter(
#        models.Personagem.id == personagem_id).first()
#    if personagem_encontrado is None:
#        raise HTTPException(
#            status_code=404, detail="Personagem não encontrado")
#    db.delete(personagem_encontrado)
#    db.commit()
#    return {"detail": "Personagem deletado com sucesso"}
