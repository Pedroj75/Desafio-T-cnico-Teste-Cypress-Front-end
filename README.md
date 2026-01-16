# Desafio Técnico - Testes e Controle de Qualidade | ESIG Group

Este projeto é parte do processo seletivo da ESIG Group para a vaga de Analista de QA. O objetivo é realizar testes automatizados utilizando o Cypress em um sistema CRUD público.

## O que foi testado

Foi criado um teste automatizado com o Cypress para simular o cadastro de um cliente com sucesso no site:

🔗 https://www.grocerycrud.com/v1.x/demo/my_boss_is_in_a_hurry/bootstrap

### Cenário implementado:
- Acessar o site e alterar o tema para Bootstrap V4
- Preencher corretamente os campos do formulário com:
  - Nome: `Teste ESIG`
  - Sobrenome: `Teste`
  - Primeiro nome: `Pedro`
  - Telefone: `84 9999-9999`
  - Endereço: `R. da Bronzita, 2002`
  - Bairro: `Lagoa Nova`
  - Cidade: `Natal`
  - Estado: `RN`
  - CEP: `59000-000`
  - País: `Brasil`
  - Representante de vendas: `Fixter`
  - Limite de crédito: `200`
- Submeter o formulário
- Validar a mensagem de sucesso:  
  `Your data has been successfully stored into the database.`

---

## 📁 Estrutura do projeto

```
prova_esig_front/
├── cypress/
│   └── e2e/
│       └── esig_front.cy.js
├── cypress.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Tecnologias e dependências utilizadas

- [Cypress](https://www.cypress.io/) — Framework de testes E2E
- Node.js v18+
- npm (Node Package Manager)

---

## 🚀 Como executar os testes

1. **Clone o repositório:**
```bash
git clone https://gitlab.com/seu-usuario/prova_esig_front.git
cd prova_esig_front
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Execute o Cypress:**
```bash
npx cypress open
```

4. **Na interface do Cypress:**
   - Clique em `E2E Testing`
   - Selecione o navegador (Chrome, Edge, etc.)
   - Clique no teste `esig_front.cy.js` para executá-lo

---

## 👨‍💻 Autor

Pedro Alcântara  
Candidato à vaga de QA na ESIG Group

---
