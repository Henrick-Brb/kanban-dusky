# 📝 Kanban-Dusky

Automação de testes **end-to-end** para um quadro Kanban hospedado em: [https://kanban-dusky-five.vercel.app/](https://kanban-dusky-five.vercel.app/)

---

## 🔍 Descrição

Este projeto tem como objetivo validar funcionalidades essenciais do Kanban:

- Criação, edição e exclusão de listas e tarefas
- Persistência dos dados após recarregar a página

Os testes seguem os cenários definidos no arquivo [`Cenarios de Teste.txt`](Cenarios%20de%20Teste.txt).

---

## 🗂 Estrutura do Projeto

| Arquivo/Pasta                        | Descrição                                                     |
| ------------------------------------ | ------------------------------------------------------------- |
| `cypress/e2e/BoardKanban.spec.cy.js` | Arquivo principal dos testes automatizados                    |
| `cypress/pages/BoardKanbanPage.js`   | Page Object com métodos para interação com o Kanban           |
| `cypress/support/`                   | Configurações e comandos customizados do Cypress              |
| `allure-results/`                     | Relatórios gerados automaticamente após a execução dos testes |

---

## 🚀 Como Executar

1. Instale as dependências:

```sh
npm install
```

2. Execute os testes:

- **Modo interativo:**

```sh
npm run cy:pc
```

- **Modo headless:**

```sh
npm run test:pc
```

- **Visualizar Report Allure:**

```sh
npm run allure-report
```

---

## 🛠 Tecnologias

- [Cypress](https://www.cypress.io/)
- [Allure](https://allurereport.org/) (relatórios)
- [cypress-xpath](https://www.npmjs.com/package/cypress-xpath)

---

## 📬 Contato

- LinkedIn: [Henrick BRB](https://www.linkedin.com/in/henrick-brb/)
- GitHub: [Henrick-Brb](https://github.com/Henrick-Brb)
- Telefone: (61) 98651-7657

