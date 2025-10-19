# Cypress Web Automation - DemoQA

Projeto de automação de testes end-to-end com [Cypress](https://www.cypress.io/) utilizando **Page Objects** e **Cucumber** (Gherkin) para testar funcionalidades do site [DemoQA](https://demoqa.com).

---

## Tecnologias utilizadas

- Cypress `12.17.4`
- Cucumber Preprocessor (`@badeball/cypress-cucumber-preprocessor`)
- Page Object Model
- Drag and Drop plugin (`@4tw/cypress-drag-drop`)
- Esbuild

---

## Estrutura do Projeto

```
cypress-web-demoqa/
├── cypress/
│   ├── e2e/
│   │   ├── features/            # Arquivos .feature com cenários Gherkin
│   │   └── step_definitions/    # Step definitions em JavaScript
│   ├── pages/                   # Page Objects
│   └── support/e2e.js           # Arquivo de suporte com importações globais
├── cypress.config.js            # Configuração Cypress + Cucumber
└── package.json                 # Dependências do projeto
```

---

## Como executar o projeto

### 1. Clone o repositório ou extraia o .zip

```bash
git clone https://github.com/tnunesam/test-cypress-web
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Execute os testes com interface

```bash
npx cypress open
```

### 4. Para rodar com tags específicas (exemplo com `@test1`)

```bash
npx cypress run --env TAGS='@test1'
```

Desenvolvido com 💻 por Thiago Melo Nunes