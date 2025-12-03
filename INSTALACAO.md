# 📦 INSTALAÇÃO COMPLETA - NotionApp

## ⚠️ IMPORTANTE: Vocês dois precisam fazer TODOS esses passos

---

## 1️⃣ INSTALAR PROGRAMAS NECESSÁRIOS

### Node.js (para o React Native)
1. Acesse: https://nodejs.org/
2. Baixe a versão **LTS** (recomendada)
3. Execute o instalador
4. Verificar instalação:
   ```bash
   node --version
   npm --version
   ```
   Deve mostrar as versões instaladas

### Java JDK 17 (para o Spring Boot)
1. Acesse: https://adoptium.net/
2. Escolha: **Java 17 (LTS)**
3. Baixe e instale
4. Verificar instalação:
   ```bash
   java --version
   ```
   Deve mostrar: `openjdk 17.x.x`

### Maven (gerenciador de dependências Java)
1. Acesse: https://maven.apache.org/download.cgi
2. Baixe o arquivo ZIP/TAR
3. Extraia para `C:\Program Files\Apache\Maven` (Windows) ou `/opt/maven` (Linux/Mac)
4. Adicione ao PATH do sistema:
   - Windows: Variáveis de Ambiente → Path → Adicionar `C:\Program Files\Apache\Maven\bin`
   - Linux/Mac: Adicionar ao `~/.bashrc` ou `~/.zshrc`:
     ```bash
     export PATH=/opt/maven/bin:$PATH
     ```
5. Verificar instalação:
   ```bash
   mvn --version
   ```

**OU** usar o Maven Wrapper (vem no projeto, mais fácil):
- Windows: `mvnw.cmd` ao invés de `mvn`
- Linux/Mac: `./mvnw` ao invés de `mvn`

### Docker Desktop
1. Acesse: https://www.docker.com/products/docker-desktop/
2. Baixe para seu sistema operacional
3. Instale e **inicie o Docker Desktop**
4. Verificar instalação:
   ```bash
   docker --version
   docker-compose --version
   ```

### Git
1. Acesse: https://git-scm.com/downloads
2. Baixe e instale
3. Configure seu nome e email:
   ```bash
   git config --global user.name "Seu Nome"
   git config --global user.email "seu.email@example.com"
   ```

### Expo Go (no celular)
1. Android: https://play.google.com/store/apps/details?id=host.exp.exponent
2. iOS: https://apps.apple.com/app/expo-go/id982107779

---

## 2️⃣ CONFIGURAR O PROJETO

### Criar Repositório no GitHub

**Um de vocês faz (apenas uma vez):**

1. Entre no GitHub: https://github.com
2. Clique em "New Repository"
3. Nome: `notion-app`
4. Deixe **PÚBLICO** ou **PRIVADO**
5. **NÃO** marque "Add README"
6. Criar repositório

### Subir o Projeto Inicial

**Quem criou o repositório:**

1. Descompacte o arquivo `notion-app-setup.zip` que te enviei
2. Abra o terminal na pasta do projeto
3. Execute:

```bash
# Inicializar git
git init

# Adicionar todos os arquivos
git add .

# Primeiro commit
git commit -m "Initial commit: setup projeto NotionApp"

# Conectar com o GitHub (TROCAR pela URL do seu repositório)
git remote add origin https://github.com/SEU_USUARIO/notion-app.git

# Criar branch develop
git checkout -b develop

# Enviar para o GitHub
git push -u origin develop

# Voltar para main e enviar
git checkout main
git push -u origin main
```

### Clonar o Projeto

**O outro dev (e quem criou também, em outro computador):**

```bash
# Clonar o repositório
git clone https://github.com/SEU_USUARIO/notion-app.git

# Entrar na pasta
cd notion-app

# Ir para branch de desenvolvimento
git checkout develop
```

---

## 3️⃣ RODAR O PROJETO PELA PRIMEIRA VEZ

### Passo 1: Subir o Banco de Dados

Na raiz do projeto:

```bash
docker-compose up -d
```

Verificar se está rodando:
```bash
docker ps
```

Deve aparecer algo como:
```
CONTAINER ID   IMAGE                NAMES
abc123def456   postgres:15-alpine   notion-app-db
```

### Passo 2: Configurar o Backend

```bash
# Entrar na pasta do backend
cd backend

# Baixar todas as dependências (primeira vez demora)
./mvnw clean install

# Se der erro de permissão no Linux/Mac:
chmod +x mvnw

# Rodar o backend
./mvnw spring-boot:run
```

**Aguarde** até aparecer: `Started BackendApplication in X seconds`

Testar se funcionou: abra no navegador
```
http://localhost:8080/api/health
```

Deve aparecer:
```json
{
  "success": true,
  "message": "API está funcionando!",
  "data": {
    "status": "UP",
    "service": "NotionApp Backend"
  }
}
```

### Passo 3: Configurar o Mobile

**Abra OUTRO terminal** (deixe o backend rodando):

```bash
# Entrar na pasta mobile
cd mobile

# Instalar dependências
npm install

# Rodar o app
npm start
```

Vai abrir uma página no navegador com um QR Code.

**Para rodar no celular:**
1. Conecte celular e PC na **MESMA rede Wi-Fi**
2. Abra o app "Expo Go" no celular
3. Escaneie o QR Code

**Para rodar no emulador:**
- Pressione `a` para Android
- Pressione `i` para iOS (só Mac)

---

## 4️⃣ CONFIGURAÇÕES ESPECÍFICAS

### Se for usar Celular Físico

1. Descubra o IP do seu computador:
   - Windows: `ipconfig` → procure "IPv4"
   - Mac: `ifconfig` → procure "inet"
   - Linux: `ip addr` → procure "inet"
   
   Exemplo: `192.168.1.100`

2. Edite o arquivo `mobile/src/services/api.js`:
   ```javascript
   // TROCAR localhost pelo SEU IP
   baseURL: 'http://192.168.1.100:8080/api',
   ```

3. Salve e reinicie o app mobile (`Ctrl + C` e `npm start` de novo)

---

## 5️⃣ WORKFLOW DIÁRIO

### Início do Dia

```bash
# 1. Puxar últimas mudanças
git checkout develop
git pull origin develop

# 2. Subir banco
docker-compose up -d

# 3. Rodar backend (em um terminal)
cd backend
./mvnw spring-boot:run

# 4. Rodar mobile (em outro terminal)
cd mobile
npm start
```

### Durante o Desenvolvimento

```bash
# Criar sua branch
git checkout -b feature/seu-nome-sua-feature

# Fazer mudanças...

# Fazer commit
git add .
git commit -m "feat: descrição do que fez"

# Enviar para o GitHub
git push origin feature/seu-nome-sua-feature
```

### Revisar Código do Parceiro

1. No GitHub, vá em "Pull Requests"
2. Veja o código que o outro fez
3. Se estiver ok, clique em "Merge"
4. Depois, ambos fazem:
   ```bash
   git checkout develop
   git pull origin develop
   ```

---

## 6️⃣ ESTRUTURA DO PROJETO

```
notion-app/
├── backend/              ← Java Spring Boot
│   ├── src/main/java/
│   │   └── com/notionapp/backend/
│   │       ├── config/       ← Configurações
│   │       ├── controller/   ← Seus endpoints REST
│   │       ├── model/        ← Suas entidades (tabelas)
│   │       ├── repository/   ← Acesso ao banco
│   │       ├── service/      ← Lógica de negócio
│   │       └── dto/          ← Objetos de transferência
│   └── src/main/resources/
│       └── application.properties  ← Config banco/JWT
│
├── mobile/               ← React Native
│   ├── src/
│   │   ├── screens/      ← Suas telas
│   │   ├── components/   ← Componentes reutilizáveis
│   │   └── services/     ← Chamadas API
│   ├── App.js            ← Arquivo principal
│   └── package.json
│
├── docker-compose.yml    ← Banco PostgreSQL
└── README.md             ← Documentação completa
```

---

## 7️⃣ DIVISÃO DO TRABALHO

### Davi - Suas APIs:
- `UserController` - CRUD de usuários
- `AuthController` - Login/Registro/JWT
- `NotaController` - CRUD de notas
- `TagController` - CRUD de tags

### João - Suas APIs:
- `TarefaController` - CRUD de tarefas
- `CalendarioController` - Eventos/Lembretes
- `CategoriaController` - CRUD de categorias
- `AnexoController` - Upload de arquivos

**Frontend:** Davi lidera, João ajuda com assets (ícones, imagens)

---

## 8️⃣ PROBLEMAS COMUNS E SOLUÇÕES

### "Port 8080 is already in use"
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <numero> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

### "Cannot connect to database"
1. Verifique se o Docker está rodando: `docker ps`
2. Se não estiver, rode: `docker-compose up -d`

### "Module not found" no mobile
```bash
cd mobile
rm -rf node_modules
npm install
```

### Git deu conflito
1. Abra o arquivo com conflito
2. Procure por `<<<<<<<`, `=======`, `>>>>>>>`
3. Escolha qual código manter
4. Remova as marcações
5. `git add .` e `git commit -m "fix: resolve conflitos"`

---

## 9️⃣ COMANDOS MAIS USADOS

### Backend
```bash
./mvnw spring-boot:run    # Rodar
./mvnw clean install      # Compilar
./mvnw test               # Testar
```

### Mobile
```bash
npm start                 # Rodar
npm install nome-da-lib   # Adicionar biblioteca
npx expo start -c         # Limpar cache e rodar
```

### Docker
```bash
docker-compose up -d      # Subir banco
docker-compose down       # Parar banco
docker ps                 # Ver containers rodando
```

### Git
```bash
git status                # Ver mudanças
git add .                 # Adicionar tudo
git commit -m "msg"       # Fazer commit
git push                  # Enviar para GitHub
git pull                  # Puxar do GitHub
```

---

## 🎯 PRÓXIMOS PASSOS

1. ✅ Instalar tudo
2. ✅ Clonar o projeto
3. ✅ Rodar pela primeira vez
4. 🎯 Cada um pega 1-2 entidades para implementar
5. 🎯 Testar as APIs no Postman/Insomnia
6. 🎯 Começar as telas no mobile

---

## 📞 DÚVIDAS?

Qualquer problema, me chame! Vou ajudar vocês a configurar e começar a codar.

**Lembrem-se:** O importante é ir devagar no começo e garantir que tudo está funcionando antes de começar a desenvolver features.

Boa sorte! 🚀
