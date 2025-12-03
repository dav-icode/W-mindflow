# ✅ CHECKLIST DE INSTALAÇÃO

Use este checklist para garantir que tudo está instalado corretamente.

---

## 📋 INSTALAÇÃO DE PROGRAMAS

### Ambos devem ter:

- [ ] **Node.js** instalado
  - Verificar: `node --version` (deve mostrar v18.x ou superior)
  - Verificar: `npm --version` (deve mostrar 9.x ou superior)

- [ ] **Java JDK 17** instalado
  - Verificar: `java --version` (deve mostrar openjdk 17.x.x)

- [ ] **Maven** instalado (ou usar o Maven Wrapper do projeto)
  - Verificar: `mvn --version` (opcional, pode usar ./mvnw)

- [ ] **Docker Desktop** instalado e **RODANDO**
  - Verificar: `docker --version`
  - Verificar: `docker-compose --version`
  - Verificar: Docker Desktop aberto e ícone na bandeja do sistema

- [ ] **Git** instalado
  - Verificar: `git --version`
  - Configurado: `git config --global user.name` (deve mostrar seu nome)
  - Configurado: `git config --global user.email` (deve mostrar seu email)

- [ ] **Expo Go** instalado no celular
  - Android: Play Store
  - iOS: App Store

---

## 🗂️ CONFIGURAÇÃO DO PROJETO

### Repositório GitHub

- [ ] Repositório criado no GitHub
- [ ] Projeto inicial enviado para o GitHub
- [ ] Branch `main` existe
- [ ] Branch `develop` existe
- [ ] Ambos têm acesso ao repositório

### Clone do Projeto

- [ ] Projeto clonado no computador
- [ ] Está na branch `develop`: `git branch` (deve mostrar * develop)

---

## 🚀 PRIMEIRA EXECUÇÃO

### Banco de Dados

- [ ] Docker Desktop está rodando
- [ ] Executou `docker-compose up -d` na raiz do projeto
- [ ] Verificou containers: `docker ps` (deve mostrar notion-app-db)

### Backend

- [ ] Entrou na pasta `backend/`
- [ ] Executou `./mvnw clean install`
- [ ] Aguardou download das dependências (primeira vez demora ~5min)
- [ ] Executou `./mvnw spring-boot:run`
- [ ] Backend iniciou sem erros
- [ ] Testou `http://localhost:8080/api/health` no navegador
- [ ] Recebeu resposta JSON com "success": true

### Mobile

- [ ] Entrou na pasta `mobile/`
- [ ] Executou `npm install`
- [ ] Aguardou instalação das dependências (~2min)
- [ ] Executou `npm start`
- [ ] Expo DevTools abriu no navegador
- [ ] QR Code apareceu

### Teste no Celular/Emulador

- [ ] Celular e PC na mesma rede Wi-Fi
- [ ] Abriu Expo Go no celular
- [ ] Escaneou o QR Code
- [ ] App abriu e mostra "NotionApp"

**OU**

- [ ] Emulador Android/iOS aberto
- [ ] Pressionou `a` (Android) ou `i` (iOS)
- [ ] App abriu no emulador

---

## 🔧 CONFIGURAÇÕES ADICIONAIS

### Se usar Celular Físico

- [ ] Descobriu IP do computador (`ipconfig` / `ifconfig` / `ip addr`)
- [ ] Anotou o IP: ___________________
- [ ] Editou `mobile/src/services/api.js` com o IP correto
- [ ] Reiniciou o app mobile
- [ ] App conecta no backend (testar depois com endpoints)

---

## 👥 CONFIGURAÇÃO EM DUPLA

### Divisão de Trabalho

- [ ] Definido quem faz quais APIs
- [ ] Davi: User, Auth, Notas, Tags
- [ ] João: Tarefas, Calendário, Categorias, Anexos

### Workflow Git

- [ ] Ambos sabem criar branches: `git checkout -b feature/nome-feature`
- [ ] Ambos sabem fazer commits: `git add .` e `git commit -m "msg"`
- [ ] Ambos sabem enviar: `git push origin nome-da-branch`
- [ ] Ambos sabem atualizar: `git checkout develop` e `git pull`

---

## 📚 CONHECIMENTO DO PROJETO

### Estrutura

- [ ] Sabem onde ficam os Controllers: `backend/src/main/java/.../controller/`
- [ ] Sabem onde ficam os Models: `backend/src/main/java/.../model/`
- [ ] Sabem onde fica a config do banco: `backend/src/main/resources/application.properties`
- [ ] Sabem onde ficam as telas do app: `mobile/src/screens/`
- [ ] Sabem onde está o serviço de API: `mobile/src/services/api.js`

### Comandos Diários

- [ ] Sabem subir o banco: `docker-compose up -d`
- [ ] Sabem rodar backend: `cd backend && ./mvnw spring-boot:run`
- [ ] Sabem rodar mobile: `cd mobile && npm start`
- [ ] Sabem parar tudo: `Ctrl + C` nos terminais + `docker-compose down`

---

## 🎯 TUDO PRONTO!

Se todos os itens acima estão marcados, vocês estão prontos para começar a desenvolver! 🚀

### Próximo Passo:
1. Cada um escolhe 1-2 entidades para começar
2. Cria sua branch
3. Implementa Model → Repository → Service → Controller
4. Testa no Postman/Insomnia
5. Faz commit e push
6. Cria Pull Request
7. O outro revisa e faz merge

---

## ❓ ALGUM ITEM NÃO MARCADO?

Volte para o arquivo `INSTALACAO.md` e siga as instruções detalhadas para aquele item específico.

Qualquer dúvida, me chame! 💬
