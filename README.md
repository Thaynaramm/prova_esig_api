# 🧪 Automação de Testes de API – DummyJSON (Cypress 13.7.3 + Postman Collection)

Este projeto é uma automação completa de testes de API utilizando **Cypress** na versão **13.7.3**, consumindo diretamente uma **Postman Collection JSON** de forma dinâmica.  
Todos os cenários são executados automaticamente sem necessidade de criar um arquivo por endpoint.

 Tecnologias utilizadas

| Tecnologia | Versão | Uso |
|-----------|---------|-----|
| **Node.js** | **18.20.0** | Ambiente de execução |
| **Cypress** | **13.7.3** | Runner de testes |
| **Mochawesome** | 7.1.3 | Relatórios HTML |
| **Postman** | Última versão | Criação da collection |
| **JavaScript** | ES6 | Automação dos testes |


# 📁 Estrutura do Projeto

📦 API cypress ESIG
┣ 📂 cypress
│ ┣ 📂 e2e
│ │ ┗ api_collection.cy.js
│ ┣ 📂 fixtures
│ │ ┗ dummy_collection.json
│ ┗ 📂 support
│ ┣ commands.js
│ ┗ e2e.js
┣ 📄 cypress.config.js
┣ 📄 cypress.env.json
┣ 📄 package.json
┗ 📄 README.md


 Como funciona a automação

✔ 1. A Collection do Postman é salva em:

✔ 2. O arquivo `api_collection.cy.js` lê automaticamente **TODOS** os cenários da collection:

- Login  
- Login inválido  
- Listar usuários  
- Buscar por nome  
- Criar usuário  
- Criar com dados inválidos  
- Atualizar usuário  
- Atualizar com valores inválidos  
- Deletar usuário  

 ✔ 3. Variáveis usadas pela API são capturadas dinamicamente:

| Variável | Como é gerada | Para que é usada |
|----------|----------------|-------------------|
| `token` | pelo login | Autorização nos endpoints |
| `userId` | pela criação | Update e Delete |

---

 ▶️ Como executar

 **1. Instalar dependências**
```sh
npm install

2. Abrir interface visual do Cypress
npm run api-tests-ui

Executar testes em modo headless
npm run api-tests

Relatórios Mochawesome

Após a execução headless, os relatórios são gerados em:
cypress/reports/

Para gerar o relatório HTML final:
npx mochawesome-merge cypress/reports/*.json > report.json
npx mochawesome-report-generator report.json

O relatório final fica em:
mochawesome-report/

Lógica da automação

O arquivo api_collection.cy.js:

Lê o JSON da collection

Cria automaticamente um teste (it) para cada item

Monta a URL substituindo {{baseUrl}}, {{token}}, {{userId}}

Executa requisição via cy.request()

Valida status e corpo

Atualiza token e userId dinamicamente

Gera logs detalhados no console

Isso elimina duplicação e mantém a estrutura limpa e escalável.

{
  "name": "api-tests",
  "version": "1.0.0",
  "scripts": {
    "api-tests": "cypress run",
    "api-tests-ui": "cypress open"
  },
  "devDependencies": {
    "cypress": "^13.7.3",
    "mochawesome": "^7.1.3",
    "mochawesome-merge": "^4.3.0",
    "mochawesome-report-generator": "^6.2.2"
  }
}

Este projeto demonstra

Automação avançada de API com Cypress

Domínio de collections Postman

Execução dinâmica de cenários

Manipulação de tokens e IDs

Boas práticas de automação

Estrutura profissional para processos seletivos

Relatórios completos para auditoria

👩‍💻 Autora

Thaynara Monteiro
Analista de teste Pleno
API Testing, Cypress e Postman