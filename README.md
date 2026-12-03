# 📋 Task Manager

Aplicação web para gerenciamento de tarefas, desenvolvida com **React, Vite e Firebase**.

O objetivo do projeto é facilitar a organização das atividades diárias por meio de uma interface simples, intuitiva e responsiva.

## 🚀 Demonstração

**Acesse a aplicação:** [Task Manager](https://task-manager-react-ruddy.vercel.app)

## ✨ Funcionalidades

- Cadastro de usuários.
- Login com e-mail e senha.
- Recuperação de senha por e-mail.
- Criação de tarefas.
- Edição e exclusão de tarefas.
- Marcação de tarefas como concluídas.
- Definição de prioridades: alta, média e baixa.
- Filtros de tarefas: todas, pendentes e concluídas.
- Dashboard com resumo e estatísticas.
- Barra de progresso das tarefas.
- Armazenamento de dados por usuário no Firebase.

## 🛠️ Tecnologias utilizadas

- React
- JavaScript
- Vite
- CSS
- Firebase Authentication
- Cloud Firestore
- Git e GitHub

## 💻 Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/jacksonproenca/task-manager-react.git
```

### 2. Entre na pasta

```bash
cd task-manager-react
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure o Firebase

Crie um projeto no [Firebase Console](https://console.firebase.google.com/).

Ative os seguintes serviços:

- Authentication: habilite o método E-mail/Senha.
- Cloud Firestore: crie o banco de dados.

Configure as credenciais do seu projeto no arquivo `src/firebase.js`.

Configure também as regras de segurança do Firestore para que cada usuário acesse somente suas próprias tarefas.

### 5. Execute a aplicação

```bash
npm run dev
```

A aplicação estará disponível no endereço indicado pelo Vite, normalmente:

`http://localhost:5173`

## 📦 Gerar versão de produção

Para gerar os arquivos de produção:

```bash
npm run build
```

Para visualizar a versão gerada:

```bash
npm run preview
```

## 📁 Estrutura do projeto

```text
task-manager-react/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── firebase.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## 🎯 Objetivo de aprendizado

Este projeto foi desenvolvido para praticar e aprimorar conhecimentos em:

- Desenvolvimento de interfaces com React.
- Componentização e gerenciamento de estados.
- Integração com Firebase.
- Autenticação de usuários.
- Operações CRUD com Firestore.
- Versionamento de código com Git.
- Publicação de aplicações web.

## 👨‍💻 Autor

**Jackson Proença**

Desenvolvedor em formação, com interesse em desenvolvimento web e tecnologias JavaScript.

[GitHub](https://github.com/jacksonproenca)

---

⭐ Se gostou do projeto, deixe uma estrela no repositório!