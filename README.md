# Inffus - Rick and Morty App

Aplicação fullstack que consome a API do Rick and Morty, armazena os dados localmente e os serve via API REST com filtragem e paginação.

## Tecnologias

**Backend**
- PHP 8.2 + Laravel 11
- Arquitetura em camadas (Domain, Application, Infrastructure)
- MySQL
- Laravel Sanctum

**Frontend**
- React 18 + Vite
- TypeScript
- TanStack React Query
- React Router DOM
- Axios

## Pré-requisitos

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/Auto-Business/teste-dev.git
cd teste-dev
```

### 2. Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Configure o banco de dados no `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=inffus
DB_USERNAME=root
DB_PASSWORD=
```

Crie o banco `inffus` no MySQL e rode as migrations:

```bash
php artisan migrate
```

Sincronize os personagens da API do Rick and Morty:

```bash
php artisan sync:characters
```

Suba o servidor:

```bash
php artisan serve
```

A API estará disponível em `http://localhost:8000`

### 3. Frontend

```bash
cd ../frontend
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

## Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/characters` | Lista personagens com filtros e paginação |
| GET | `/api/characters/{id}` | Detalhes de um personagem |

### Parâmetros de filtragem

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `name` | string | Filtra por nome |
| `status` | string | Filtra por status (Alive, Dead, unknown) |
| `species` | string | Filtra por espécie |
| `gender` | string | Filtra por gênero (Male, Female, Genderless, unknown) |
| `page` | int | Página atual (padrão: 1) |
| `per_page` | int | Itens por página (padrão: 30) |

### Exemplo de resposta

```json
{
  "data": [
    {
      "id": 1,
      "external_id": 1,
      "name": "Rick Sanchez",
      "status": "Alive",
      "species": "Human",
      "type": "",
      "gender": "Male",
      "origin": "Earth (C-137)",
      "location": "Citadel of Ricks",
      "image": "https://rickandmortyapi.com/api/character/avatar/1.jpeg"
    }
  ],
  "meta": {
    "current_page": 1,
    "last_page": 28,
    "per_page": 30,
    "total": 826
  }
}
```

## Arquitetura do Backend
backend/app/
├── Domain/
│   └── Character/
│       ├── Character.php              # Entidade pura
│       └── CharacterRepository.php   # Interface do repositório
├── Application/
│   └── UseCases/
│       ├── SyncCharactersUseCase.php  # Sincroniza da API externa
│       └── ListCharactersUseCase.php  # Lista com filtros e paginação
├── Infrastructure/
│   ├── Eloquent/
│   │   └── EloquentCharacterRepository.php  # Implementação MySQL
│   └── Http/
│       └── RickAndMortyApiClient.php         # Client HTTP externo
└── Http/
└── Controllers/
└── CharacterController.php

## Sincronização dos personagens

O sync é feito manualmente via Artisan Command. Rode uma vez após configurar o ambiente:

```bash
php artisan sync:characters
```

O comando busca todos os personagens da API do Rick and Morty (~826) e salva no banco de dados local. Como a série está finalizada, não é necessário rodar novamente a menos que o banco seja resetado.

## Funcionalidades

- Listagem paginada de personagens
- Filtros por nome, status, espécie e gênero
- Página de detalhes de cada personagem
- Cache automático via React Query (5 minutos)
- Design responsivo com TailwindCSS
- Interface estilo HQ/cartoon temática da série