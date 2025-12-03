# 🚀 Guia Rápido - Comandos do Dia a Dia

## Iniciar o Projeto (Todo Dia)

### 1. Subir o Banco de Dados
```bash
# Na raiz do projeto
docker-compose up -d
```

### 2. Rodar o Backend
```bash
# No diretório backend/
./mvnw spring-boot:run
```

### 3. Rodar o Mobile
```bash
# No diretório mobile/
npm start
```

## Git - Comandos Essenciais

### Antes de Começar a Codar
```bash
git checkout develop
git pull origin develop
git checkout -b feature/seu-nome-sua-feature
```

### Durante o Desenvolvimento
```bash
# Ver o que mudou
git status

# Adicionar mudanças
git add .

# Fazer commit
git commit -m "feat: descrição da mudança"

# Enviar para o GitHub
git push origin feature/seu-nome-sua-feature
```

### Ver Branches Disponíveis
```bash
git branch -a
```

### Trocar de Branch
```bash
git checkout nome-da-branch
```

### Puxar Mudanças de Outro Dev
```bash
git checkout develop
git pull origin develop
```

## Backend - Comandos Maven

### Compilar o Projeto
```bash
./mvnw clean install
```

### Rodar Testes
```bash
./mvnw test
```

### Limpar e Compilar
```bash
./mvnw clean compile
```

### Ver Dependências
```bash
./mvnw dependency:tree
```

## Mobile - Comandos NPM

### Instalar Dependências
```bash
npm install
```

### Adicionar Nova Lib
```bash
npm install nome-da-lib
```

### Limpar Cache do Expo
```bash
npx expo start -c
```

### Ver Logs no Console
```bash
# Depois de abrir o app
npx react-native log-android  # Para Android
npx react-native log-ios      # Para iOS
```

## Docker - Comandos Úteis

### Ver Containers Rodando
```bash
docker ps
```

### Ver Todos os Containers
```bash
docker ps -a
```

### Parar o Banco
```bash
docker-compose down
```

### Parar e Limpar Tudo
```bash
docker-compose down -v
```

### Ver Logs do Banco
```bash
docker-compose logs -f postgres
```

### Acessar o Banco via Terminal
```bash
docker exec -it notion-app-db psql -U devuser -d notionapp
```

## Testar a API (Postman/Insomnia/curl)

### Health Check
```bash
curl http://localhost:8080/api/health
```

### Exemplo POST (quando tiver endpoint)
```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456","nome":"Test User"}'
```

## Atalhos do VSCode/Cursor

- `Ctrl + P` - Buscar arquivo
- `Ctrl + Shift + P` - Abrir comandos
- `Ctrl + B` - Toggle sidebar
- `Ctrl + J` - Toggle terminal
- `Ctrl + /` - Comentar linha
- `Alt + Up/Down` - Mover linha
- `Ctrl + D` - Selecionar próxima ocorrência

## Troubleshooting Rápido

### Backend não inicia
```bash
# Verificar se a porta 8080 está livre
# Windows
netstat -ano | findstr :8080

# Mac/Linux
lsof -i :8080
```

### Mobile não conecta
```bash
# Limpar cache e reiniciar
cd mobile
rm -rf node_modules
npm install
npx expo start -c
```

### Git deu conflito
```bash
# Ver arquivos com conflito
git status

# Abrir arquivo, resolver conflito (<<<< ==== >>>>)
# Depois:
git add .
git commit -m "fix: resolve conflitos"
```

### Esqueci em qual branch estou
```bash
git branch
# O * mostra a branch atual
```

### Quero descartar mudanças locais
```bash
# CUIDADO: Isso apaga as mudanças!
git checkout .
```

## Parar Tudo no Final do Dia

```bash
# Parar backend: Ctrl + C no terminal

# Parar mobile: Ctrl + C no terminal

# Parar banco:
docker-compose down
```

## Dicas

- **Sempre** faça `git pull` antes de começar a codar
- Faça commits pequenos e frequentes
- Teste sua API antes de fazer commit
- Mantenha o README atualizado
- Use mensagens de commit claras: `feat:`, `fix:`, `refactor:`, `docs:`
