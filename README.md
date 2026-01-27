# ⚛️ WikiFans - The Big Bang Theory Database

![Status](https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge)
![Full Stack](https://img.shields.io/badge/Full%20Stack-FastAPI%20%2B%20React-blue?style=for-the-badge)
![Design](https://img.shields.io/badge/Style-Tailwind_CSS_v4-38bdf8?style=for-the-badge)

> Uma aplicação Full Stack moderna, responsiva e internacionalizada (i18n) para consultar dados detalhados dos personagens da série The Big Bang Theory.

---

## Links

- **Live Demo (Vercel):** [Clique aqui para acessar o projeto](https://wiki-fans.vercel.app/)
- **API Documentation (Render):** [Swagger UI](https://wikifans.onrender.com/docs)

---

## Screenshots

### Desktop (Web)

| Home | Detalhes |
|:---:|:---:|
| ![Home Desktop](./front-end/wiki-fans/src/img/homePC.png) | ![Detalhes Desktop](./front-end/wiki-fans/src/img/DatailsPC.png) |

### Mobile (Responsivo)

| Home Mobile | Detalhes Mobile |
|:---:|:---:|
| ![Home Mobile](./front-end/wiki-fans/src/img/HomePhone.png) | ![Detalhes Mobile](./front-end/wiki-fans/src/img/DatailsPhone1.png) |

---

## Sobre o Projeto

Este projeto foi desenvolvido para demonstrar competências avançadas em desenvolvimento web Full Stack, focando em **Arquitetura Limpa**, **Design System Escalável** e **User Experience (UX)**.

A aplicação consome uma API RESTful própria desenvolvida em Python, servindo dados bilíngues (Português/Inglês). O Frontend utiliza React com uma arquitetura modular, sistema de temas via variáveis CSS e animações fluidas.

### Principais Funcionalidades

-   **Internacionalização (i18n):** Suporte nativo a Inglês e Português com troca instantânea de idioma via **Context API**.
-   **Design System Personalizado:** Implementado com o novo **Tailwind CSS v4**, utilizando variáveis de tema CSS para cores semânticas (`primary`, `secondary`, `surface`).
-   **Responsividade Mobile-First:** Layout fluido que se adapta de celulares a desktops, utilizando Grid e Flexbox.
-   **Busca Híbrida:** Backend preparado para buscar personagens tanto por `ID`
-   **Performance:** Backend assíncrono com FastAPI e Frontend otimizado com Vite.

---

## Tecnologias Utilizadas

### Frontend
-   **React.js** (Ecossistema Vite)
-   **Tailwind CSS v4** (Estilização Moderna)
-   **Framer Motion** (Animações de entrada e layout)
-   **Axios** (Comunicação HTTP)
-   **Lucide React** (Iconografia)
-   **React Router Dom** (SPA Routing)

### Backend
-   **Python 3.12**
-   **FastAPI** (Framework ASGI de alta performance)
-   **SQLAlchemy** (ORM para manipulação de dados)
-   **SQLite** (Banco de dados relacional)
-   **Pydantic** (Validação de schemas)
-   **Uvicorn** (Servidor Web)

### Infraestrutura & DevOps
-   **Vercel** (Deploy do Frontend)
-   **Render** (Deploy do Backend)
-   **Git/GitHub** (Controle de Versão)

## Como Rodar Localmente
Siga os passos abaixo para clonar e executar o projeto na sua máquina.

### Pré-requisitos
- Node.js e npm instalados
- Python 3.10+ instalado

### 1- BackEnd

 ```bash
# Entre na pasta do backend
cd back-end

# (Opcional) Crie um ambiente virtual
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

# Instale as dependências
pip install -r requirements.txt

# Execute o servidor
uvicorn main:app --reload
 ```

### 1- BackEnd

```bash
# Entre na pasta do frontend
cd front-end

# Instale as dependências
npm install

# Crie um arquivo .env na raiz da pasta front-end
echo "VITE_API_URL=[http://127.0.0.1:8000](http://127.0.0.1:8000)" > .env

# Execute o projeto
npm run dev

```

## Endpoints da API

A API foi construída seguindo os padrões RESTful. Abaixo estão as principais rotas disponíveis:

| Método | Endpoint | Descrição | Exemplo de Uso |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | **Health Check:** Verifica se a API está online e respondendo. | `https://wikifans.onrender.com/` |
| `GET` | `/personagens` | **Listar Todos:** Retorna um array com o resumo de todos os personagens cadastrados. | `https://wikifans.onrender.com/personagens` |
| `GET` | `/personagens/{personagem_id}` | **Detalhes:** Busca um personagem específico. Aceita tanto o **ID** (numérico) quanto o **Slug** (texto). | `/personagens/1`

## Autor
Desenvolvido por Pablo Miguel Dias Ortiz.
