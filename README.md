# Sistema Web Granja (SWG) — Front-end

Interface web do **Sistema Web Granja (SWG)** desenvolvida em Angular, responsável por conectar produtores avícolas (fornecedores), compradores e administradores para gestão de catálogo de produtos, estoque e cadastros.

## Acesso à Aplicação

- **Aplicação em Produção (Vercel):** https://sistema-web-granja.vercel.app/
---

## Funcionalidades por Perfil de Acesso

- **Visitante (acesso público sem login):**
  - Visualização do catálogo de produtos disponíveis de fornecedores ativos.
  - Filtragem de produtos por lote, fornecedor, faixa de preço e tipo.
  - Consulta dos dados de contato do fornecedor de cada produto.

- **Fornecedor (autenticado via JWT):**
  - Cadastro de nova conta com validação e máscaras de CNPJ e telefone.
  - Edição dos dados cadastrais (nome, endereço, telefone, e-mail e senha) na tela **Minha Conta**.
  - Gerenciamento completo dos próprios produtos (**Meus Produtos**): cadastro com imagem, edição e exclusão.

- **Administrador (autenticado via JWT):**
  - Consulta da lista geral de fornecedores cadastrados com busca e visualização de status (Ativo/Inativo).
  - Inativação (exclusão lógica) de fornecedores e seus respectivos produtos em estoque.

---

## Tecnologias e Arquitetura

- **Angular** (Standalone Components e roteamento SPA)
- **TypeScript** (tipagem estática de modelos, serviços e respostas da API)
- **Reactive Forms** (validação de formulários e máscaras de entrada)
- **HttpClient & Interceptors** (`AuthInterceptor` para envio automático do token `Bearer` nas rotas protegidas)
- **HTML5 & SCSS** (estilização modular e layout responsivo)

### Estrutura de Pastas (`src/app`)

```text
src/app/
├── components/     # Componentes reutilizáveis (ex.: menu lateral)
├── interceptors/   # Interceptador HTTP para injeção do token JWT
├── models/         # Interfaces TypeScript (DTOs de autenticação, fornecedor e produto)
├── pages/          # Telas da aplicação (login, cadastro, produtos, fornecedores, minha-conta, meus-produtos)
└── services/       # Comunicação com os endpoints da API REST
```

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.27.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
