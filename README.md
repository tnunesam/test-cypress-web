# Cypress Web Automation - DemoQA

Projeto de automação de testes end-to-end com [Cypress](https://www.cypress.io/) utilizando **Page Objects** e **Cucumber** (Gherkin) para testar funcionalidades do site [DemoQA](https://demoqa.com).

---

## 🔧 Tecnologias utilizadas

- Cypress `12.17.4`
- Cucumber Preprocessor (`@badeball/cypress-cucumber-preprocessor`)
- Page Object Model
- Drag and Drop plugin (`@4tw/cypress-drag-drop`)
- Esbuild

---

## 📁 Estrutura do Projeto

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

## 🚀 Como executar o projeto

### 1. Clone o repositório ou extraia o .zip

```bash
git clone https://github.com/seu-usuario/cypress-web-demoqa.git
cd cypress-web-demoqa
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Execute os testes com interface

```bash
npx cypress open
```

### 4. Para rodar com tags específicas (exemplo com `@form`)

```bash
npx cypress run --env TAGS='@form'
```

---

## ✅ Funcionalidades Automatizadas

| Módulo               | Submenu          | Funcionalidade                                                   |
|----------------------|------------------|------------------------------------------------------------------|
| Forms                | Practice Form    | Preenchimento e envio do formulário                              |
| Alerts & Windows     | Browser Windows  | Abrir nova janela e validar conteúdo                             |
| Elements             | Web Tables       | CRUD completo de registros, incluindo testes dinâmicos           |
| Widgets              | Progress Bar     | Interação com barra de progresso (start, stop, reset)            |
| Interactions         | Sortable         | Ordenação de itens via drag and drop                             |

---

## 📄 Licença

Este projeto é open-source e pode ser utilizado para fins educacionais, profissionais ou pessoais. Credite com ⭐ se for útil!

---

Desenvolvido com 💻 por [Seu Nome ou GitHub]