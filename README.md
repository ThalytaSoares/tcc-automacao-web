# 🧪 Trabalho Final - Automação Web com Cypress

Este projeto foi desenvolvido como **Trabalho de Conclusão da disciplina de Automação de Testes**, implementando casos de teste automatizados para a aplicação fictícia [Automation Exercise](https://automationexercise.com/).

Os testes foram desenvolvidos em **Cypress puro (sem Page Objects)** e geram relatórios HTML com o **Mochawesome**.

---

## 🎯 Objetivo

Automatizar os seguintes casos de teste descritos na seção “Test Cases” do site **Automation Exercise**:

- ✅ **Test Case 1** - Register User  
- ✅ **Test Case 2** - Login User with correct email and password  
- ✅ **Test Case 3** - Login User with incorrect email and password  
- ✅ **Test Case 4** - Logout User  
- ✅ **Test Case 5** - Register User with existing email  
- ✅ **Test Case 6** - Contact Us Form  
- ✅ **Test Case 8** - Verify All Products and Product Detail Page  
- ✅ **Test Case 9** - Search Product  
- ✅ **Test Case 10** - Verify Subscription in Home Page  
- ✅ **Test Case 15** - Place Order: Login, Checkout and Payment  

---

## 🧰 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Cypress](https://www.cypress.io/)
- [Mochawesome](https://github.com/adamgruber/mochawesome)
- [Mochawesome Merge](https://github.com/antontelesh/mochawesome-merge)
- [Marge](https://github.com/matty21/marge)

---

## ⚙️ Instalação do Projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/seu-usuario/trabalho-final-automacao-web.git
cd trabalho-final-automacao-web
```
## 2️⃣ Instalar as Dependências

Antes de executar os testes, instale todas as dependências necessárias com o comando:

```bash
npm install
```
## ▶️ Como Executar os Testes
🔹 Modo Interativo (GUI)
Abre o painel do Cypress para visualizar os testes rodando no navegador:

```bash
npx cypress open
```
## 🔹 Modo Headless (sem interface)
Executa todos os testes automaticamente (usando o navegador Electron):
```bash
npx cypress run --browser electron
```
## 🧾 Geração de Relatórios
Após a execução dos testes, os relatórios são gerados com Mochawesome em formato HTML.
```bash
🔹 Passos para gerar o relatório consolidado
npx mochawesome-merge cypress/reports/*.json > cypress/reports/report.json
npx marge cypress/reports/report.json --reportDir cypress/reports --reportTitle "Relatório de Testes - Automation Exercise"
📍 O relatório final será salvo em:
cypress/reports/report.html
```
## 🧩 Estrutura de Pastas
```bash
📦 trabalho-final-automacao-web
 ┣ 📂 cypress
 ┃ ┣ 📂 e2e
 ┃ ┃ ┣ 📜 testCase1_registerUser.cy.js
 ┃ ┃ ┣ 📜 testCase2_loginUser.cy.js
 ┃ ┃ ┣ 📜 testCase3_loginIncorrect.cy.js
 ┃ ┃ ┣ 📜 testCase4_logout.cy.js
 ┃ ┃ ┣ 📜 testCase5_existingEmail.cy.js
 ┃ ┃ ┣ 📜 testCase6_contactForm.cy.js
 ┃ ┃ ┣ 📜 testCase8_products.cy.js
 ┃ ┃ ┣ 📜 testCase9_searchProduct.cy.js
 ┃ ┃ ┣ 📜 testCase10_verifySubscription.cy.js
 ┃ ┃ ┗ 📜 testCase15_checkoutPayment.cy.js
 ┃ ┣ 📂 reports
 ┃ ┗ 📂 fixtures
 ┣ 📜 cypress.config.js
 ┣ 📜 package.json
 ┣ 📜 README.md
 ┗ 📜 .gitignore
```
## 🧠 Boas Práticas Adotadas
- ✅ Uso de seletores estáveis (data-qa, contains)
- 🧩 Testes independentes e reutilizáveis
- 👀 Verificações de visibilidade antes de interações (.should('be.visible'))
- 📂 Estrutura modular e organizada por caso de teste
- 🧾 Geração automática de relatório HTML consolidado com Mochawesome

## 👩‍💻 Autora

Thalyta Soares
- Pós-graduanda em Automação de Testes • Analista de Testes QA
- 📧 thalytagsoares@gmail.com
- 🔗 LinkedIn: https://www.linkedin.com/in/thalyta-gomes-analistadeteste/

## 📄 Licença

Este projeto é apenas para fins acadêmicos e didáticos.
