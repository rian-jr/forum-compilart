# Contexto do Projeto - Backend Forum CompilArt

## Descrição Geral
Este é o backend de um fórum chamado CompilArt, desenvolvido em Node.js com TypeScript, utilizando Express para as rotas, Prisma como ORM para interação com o banco de dados PostgreSQL, e Zod para validação de dados. O projeto segue uma arquitetura MVC (Model-View-Controller) adaptada, com separação clara entre rotas, controladores, serviços e middlewares.

## Arquitetura
O projeto segue uma arquitetura em camadas, inspirada no padrão MVC, com a seguinte estrutura:

- **Rotas (Routes)**: Recebem as requisições HTTP e direcionam para os controladores apropriados.
- **Controladores (Controllers)**: Recebem a requisição das rotas, validam os dados iniciais e passam para os serviços. Após o processamento, retornam a resposta para o usuário.
- **Serviços (Services)**: Contêm a lógica de negócio, realizam operações no banco de dados via Prisma e retornam os dados para os controladores.
- **Banco de Dados**: Utiliza PostgreSQL com Prisma como ORM para modelagem e migrações.

Fluxo: Rotas > Controladores > Serviços > Banco de Dados > Serviços > Controladores > Usuário

## Organização de Pastas
```
backend/
├── prisma/
│   ├── schema.prisma          # Definição dos modelos e configurações do banco
│   └── migrations/            # Migrações do banco de dados
├── src/
│   ├── @types/                # Tipos TypeScript customizados
│   ├── config/                # Configurações (se houver)
│   ├── controllers/           # Controladores da aplicação
│   │   ├── category/          # Controladores relacionados a categorias
│   │   └── user/              # Controladores relacionados a usuários
│   ├── generated/             # Código gerado pelo Prisma
│   ├── middlewares/           # Middlewares de autenticação, validação, etc.
│   ├── prisma/                # Cliente Prisma configurado
│   ├── routes.ts              # Definição das rotas
│   ├── schemas/               # Schemas de validação com Zod
│   ├── server.ts              # Arquivo principal do servidor
│   └── services/              # Serviços com lógica de negócio
│       ├── category/          # Serviços de categoria
│       └── user/              # Serviços de usuário
├── package.json               # Dependências e scripts
├── tsconfig.json              # Configuração TypeScript
└── prisma.config.ts           # Configuração Prisma (se aplicável)
```

## Tecnologias e Versões
### Dependências Principais
- **Node.js**: Ambiente de execução JavaScript
- **TypeScript**: ^5.9.3 - Superset do JavaScript com tipagem estática
- **Express**: ^5.2.1 - Framework web para Node.js
- **Prisma**: ^7.4.2 - ORM para banco de dados
- **PostgreSQL**: Banco de dados relacional
- **Zod**: ^4.3.6 - Biblioteca de validação de schemas
- **JWT (jsonwebtoken)**: ^9.0.3 - Para autenticação baseada em tokens
- **bcryptjs**: ^3.0.3 - Para hash de senhas
- **CORS**: ^2.8.6 - Para permitir requisições cross-origin

### Dependências de Desenvolvimento
- **@types/express**: ^5.0.6
- **@types/node**: ^25.3.3
- **@types/pg**: ^8.18.0
- **@types/cors**: ^2.8.19
- **@types/jsonwebtoken**: ^9.0.10
- **tsx**: ^4.21.0 - Executor TypeScript

## Modelagem do Banco de Dados
O banco de dados utiliza PostgreSQL com os seguintes modelos definidos no Prisma:

### Enum Role
- STAFF (padrão)
- ADMIN

### Model User
- id: Int (chave primária, autoincremento)
- name: String
- email: String (único)
- password: String
- role: Role (padrão: STAFF)
- problems: Relacionamento com Problem[]
- createdAt: DateTime
- updatedAt: DateTime

### Model Categorie
- id: Int (chave primária, autoincremento)
- name: String
- problems: Relacionamento com Problem[]
- createdAt: DateTime
- updatedAt: DateTime

### Model Problem
- id: Int (chave primária, autoincremento)
- authorId: Int (chave estrangeira para User)
- author: Relacionamento com User
- imageUrl: String? (opcional)
- name: String
- description: String (tipo Text)
- categorieId: Int (chave estrangeira para Categorie)
- categorie: Relacionamento com Categorie (onDelete: Cascade)
- createdAt: DateTime
- updatedAt: DateTime

## Endpoints
### Usuários
- **POST /users**: Cria um novo usuário
  - Body: { name, email, password }
  - Validação: createUserSchema
- **POST /session**: Faz login do usuário
  - Body: { email, password }
  - Validação: authUserSchema
  - Retorna: Token JWT
- **GET /me**: Retorna detalhes do usuário logado
  - Middleware: isAuthenticated

### Categorias
- **POST /category**: Cria uma nova categoria
  - Body: { name }
  - Middlewares: isAuthenticated, isAdmin
  - Validação: createCategorySchema

## Validações (Schemas com Zod)
### createUserSchema
- name: string, mínimo 3 caracteres
- email: email válido
- password: string, mínimo 6 caracteres

### authUserSchema
- email: email válido
- password: string obrigatório

### createCategorySchema
- name: string, mínimo 2 caracteres

As validações são aplicadas via middleware `validateSchema`, que retorna erros detalhados em caso de falha.

## Middlewares
### validateSchema
- Valida os dados da requisição (body, query, params) contra um schema Zod
- Retorna erro 400 com detalhes dos campos inválidos

### isAuthenticated
- Verifica se o usuário está autenticado via token JWT no header Authorization
- Extrai o user_id do token e adiciona à requisição
- Retorna erro 401 se não autenticado ou token inválido

### isAdmin
- Verifica se o usuário logado tem role ADMIN
- Depende do isAuthenticated (deve ser executado após)
- Retorna erro 401 se não for admin

## Como Executar
1. Instalar dependências: `npm install`
2. Configurar variáveis de ambiente (arquivo .env com JWT_SECRET e DATABASE_URL)
3. Executar migrações: `npx prisma migrate dev`
4. Gerar cliente Prisma: `npx prisma generate`
5. Iniciar servidor: `npm run dev`

O servidor roda em modo de desenvolvimento com tsx watch.</content>
<parameter name="filePath">h:\projetos-pessoais\forum-compilart\backend\CONTEXT.md