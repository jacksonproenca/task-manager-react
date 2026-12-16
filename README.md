# ✅ GerenciadorTarefa

![CI](https://github.com/jacksonproenca/task-manager-react/actions/workflows/ci.yml/badge.svg)

Aplicação web para gerenciamento de tarefas, desenvolvida com **React, Vite e Firebase**.

O objetivo do projeto é facilitar a organização das atividades diárias por meio de uma interface simples, intuitiva e responsiva.

## 🚀 Demonstração

**Acesse a aplicação:** [GerenciadorTarefa](https://task-manager-react-ruddy.vercel.app)

![Visão geral com estatísticas, progresso e próximas tarefas](docs/visao-geral.png)

<img src="docs/celular.png" alt="Visão geral no celular" width="260">

<sub>Telas com dados de exemplo.</sub>

## ✨ Funcionalidades

- Cadastro, login com e-mail e senha e recuperação de senha.
- Criação, edição (direto na lista) e exclusão de tarefas, com confirmação antes de excluir.
- Marcação de tarefas como concluídas pelo checkbox.
- Prioridades alta, média e baixa.
- Ordenação automática: pendentes primeiro, depois por prioridade e pelas mais recentes.
- Filtros (todas, pendentes e concluídas) com contadores e busca sem diferenciar acentos.
- Tema claro e escuro, que segue o sistema e fica salvo no navegador.
- Visão geral com saudação, estatísticas, anel de progresso, pendentes por prioridade e próximas tarefas (que podem ser concluídas ali mesmo).
- Atualização em tempo real com o Firestore.
- Mensagens de erro e de sucesso na própria tela, sem pop-ups.
- Interface responsiva (menu lateral vira barra no celular) e acessível (labels, navegação por teclado, leitores de tela).
- Dados separados por usuário e protegidos por regras de segurança.

## 🛠️ Tecnologias utilizadas

- React 19 (componentes e hooks personalizados)
- JavaScript
- Vite
- CSS (com variáveis CSS e tema escuro)
- Firebase Authentication
- Cloud Firestore
- Vitest e Testing Library
- ESLint
- GitHub Actions (integração contínua)
- Git e GitHub
- Vercel (deploy)

## 💻 Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/jacksonproenca/task-manager-react.git
cd task-manager-react
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/).
2. Ative o **Authentication** com o método E-mail/Senha.
3. Crie o banco **Cloud Firestore**.
4. Copie o arquivo `.env.example` para `.env` e preencha com as credenciais do seu projeto:

```bash
cp .env.example .env
```

5. Publique as regras de segurança do arquivo [`firestore.rules`](firestore.rules) no Firestore (Console > Firestore > Regras). Elas garantem que cada usuário só acesse as próprias tarefas.

### 4. Execute a aplicação

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

## 🧪 Scripts disponíveis

| Comando              | O que faz                                   |
| -------------------- | ------------------------------------------- |
| `npm run dev`        | Inicia o servidor de desenvolvimento        |
| `npm test`           | Roda os testes uma vez                      |
| `npm run test:watch` | Roda os testes a cada alteração             |
| `npm run lint`       | Verifica o código com o ESLint              |
| `npm run build`      | Gera a versão de produção na pasta `dist`   |
| `npm run preview`    | Mostra localmente a versão de produção      |

A cada push, o GitHub Actions roda lint, testes e build automaticamente.

## 📁 Estrutura do projeto

```text
src/
├── components/          # Componentes da interface
│   ├── AreaLogada.jsx   # Layout e lógica da área do usuário logado
│   ├── Login.jsx        # Login, cadastro e recuperação de senha
│   ├── Sidebar.jsx
│   ├── Dashboard.jsx    # Visão geral com progresso e próximas tarefas
│   ├── PaginaTarefas.jsx
│   ├── FormTarefa.jsx
│   ├── TarefaItem.jsx   # Item da lista com edição e exclusão inline
│   ├── Icone.jsx        # Ícones SVG sem dependências externas
│   └── ...
├── constants/           # Prioridades disponíveis
├── hooks/
│   ├── useAuth.js       # Usuário logado
│   ├── useTarefas.js    # Tarefas em tempo real do Firestore
│   └── useTema.js       # Tema claro/escuro salvo no navegador
├── services/
│   └── tarefasService.js  # Todas as operações com o Firestore
├── utils/               # Funções puras (estatísticas, filtros, busca, ordenação, saudação, erros)
├── App.jsx
├── firebase.js          # Inicialização do Firebase a partir do .env
└── main.jsx
```

## 🧠 Decisões técnicas

- **Separação de responsabilidades:** a interface (components) não fala direto com o Firestore. O acesso a dados fica em `services`, a leitura em tempo real em um hook (`useTarefas`) e as regras de negócio em funções puras (`utils`), o que facilita testar e manter.
- **Funções puras testáveis:** estatísticas, filtros e ordenação não dependem do React nem do Firebase, então têm testes unitários simples.
- **Testes de componentes:** os testes simulam o uso real (digitar, clicar, escolher prioridade) com a Testing Library.
- **Segurança:** as credenciais ficam em variáveis de ambiente e as regras do Firestore validam o dono e o formato de cada tarefa.
- **Performance:** o build separa React e Firebase em arquivos próprios, que o navegador guarda em cache entre deploys.

## 🎯 Objetivo de aprendizado

Este projeto foi desenvolvido para praticar e aprimorar conhecimentos em:

- Desenvolvimento de interfaces com React.
- Componentização, hooks personalizados e gerenciamento de estados.
- Integração com Firebase (Authentication e Firestore).
- Operações CRUD em tempo real.
- Testes automatizados e integração contínua.
- Versionamento de código com Git.
- Publicação de aplicações web.

## 👨‍💻 Autor

**Jackson Proença**

Desenvolvedor em formação, com interesse em desenvolvimento web e tecnologias JavaScript.

[GitHub](https://github.com/jacksonproenca)

---

⭐ Se gostou do projeto, deixe uma estrela no repositório!
