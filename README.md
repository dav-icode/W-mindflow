# NotionApp - Organizador Pessoal

Aplicativo mobile estilo Notion para organização de estudos, treinos e rotina.

## 🚀 Stack Tecnológica

- **Frontend:** React Native + Expo + NativeWind (Tailwind CSS)
- **Backend:** Java 17 + Spring Boot 3.2
- **Banco de Dados:** PostgreSQL 15

## 📋 Pré-requisitos

### Ambos precisam ter instalado:

1. **Node.js** (v18 ou superior)
   - Download: https://nodejs.org/

2. **Java JDK 17**
   - Download: https://www.oracle.com/java/technologies/downloads/#java17
   - Ou OpenJDK: https://adoptium.net/

3. **Maven** (v3.8 ou superior)
   - Download: https://maven.apache.org/download.cgi
   - Ou usar o Maven Wrapper incluído no projeto

4. **Docker Desktop**
   - Download: https://www.docker.com/products/docker-desktop/

5. **Git**
   - Download: https://git-scm.com/downloads

### Para rodar no celular:

6. **Expo Go App**
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
   - iOS: https://apps.apple.com/app/expo-go/id982107779

## 🔧 Configuração Inicial

### 1. Clonar o Repositório (quando criarem)

```bash
git clone <URL_DO_REPOSITORIO>
cd notion-app
```

### 2. Subir o Banco de Dados PostgreSQL

Na raiz do projeto:

```bash
docker-compose up -d
```

Verificar se está rodando:
```bash
docker ps
```

### 3. Configurar o Backend

```bash
cd backend

# Instalar dependências
./mvnw clean install

# Rodar o backend
./mvnw spring-boot:run
```

O backend vai estar rodando em: http://localhost:8080

Testar se está funcionando: http://localhost:8080/api/health

### 4. Configurar o Frontend

```bash
cd mobile

# Instalar dependências
npm install

# Rodar o app
npm start
```

Vai abrir o Expo DevTools no navegador. Você pode:
- Escanear o QR Code com o app Expo Go no celular
- Pressionar 'a' para Android emulator
- Pressionar 'i' para iOS simulator

## 📱 Rodando no Celular Físico

### Importante: Celular e Computador devem estar na MESMA REDE Wi-Fi

1. Baixe o app "Expo Go" na Play Store/App Store
2. Rode `npm start` no diretório mobile
3. Escaneie o QR Code com o Expo Go
4. **Ajuste o IP do backend no arquivo `mobile/src/services/api.js`:**

```javascript
// Trocar para o IP da sua máquina na rede local
baseURL: 'http://SEU_IP_LOCAL:8080/api',
// Exemplo: baseURL: 'http://192.168.1.100:8080/api',
```

**Como descobrir seu IP local:**
- Windows: `ipconfig` no cmd, procure por "IPv4"
- Mac/Linux: `ifconfig` ou `ip addr`, procure por "inet"

## 👥 Trabalhando em Equipe

### Estrutura de Branches

```
main (produção)
├── develop (desenvolvimento)
    ├── feature/seu-nome-sua-feature
    └── feature/outro-nome-outra-feature
```

### Fluxo de Trabalho

1. **Sempre puxar as últimas alterações antes de começar:**
```bash
git checkout develop
git pull origin develop
```

2. **Criar uma branch para sua feature:**
```bash
git checkout -b feature/davi-auth-api
# ou
git checkout -b feature/joao-notas-api
```

3. **Fazer commits frequentes:**
```bash
git add .
git commit -m "feat: implementa autenticação de usuários"
```

4. **Enviar para o repositório:**
```bash
git push origin feature/davi-auth-api
```

5. **Criar Pull Request no GitHub/GitLab**
   - O outro dev vai revisar antes de fazer merge

### Divisão das APIs

**Davi:**
- Autenticação (Login, Registro, JWT)
- Usuários (CRUD, Perfil)
- Notas (CRUD)
- Tags (CRUD)

**João:**
- Tarefas (CRUD)
- Calendário (Eventos, Lembretes)
- Categorias (CRUD)
- Anexos (Upload de arquivos)

## 📁 Estrutura dos Diretórios

```
notion-app/
├── backend/              # API Java Spring Boot
│   ├── src/
│   │   └── main/
│   │       ├── java/com/notionapp/backend/
│   │       │   ├── config/       # Configurações (CORS, Security)
│   │       │   ├── controller/   # Controllers REST
│   │       │   ├── dto/          # DTOs (Data Transfer Objects)
│   │       │   ├── model/        # Entidades JPA
│   │       │   ├── repository/   # Repositories
│   │       │   └── service/      # Lógica de negócio
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
├── mobile/               # App React Native
│   ├── src/
│   │   ├── components/   # Componentes reutilizáveis
│   │   ├── screens/      # Telas do app
│   │   ├── services/     # API calls
│   │   └── utils/        # Funções utilitárias
│   ├── App.js
│   └── package.json
│
└── docker-compose.yml    # PostgreSQL
```

## 🐛 Problemas Comuns

### Backend não conecta no banco
- Verifique se o Docker está rodando: `docker ps`
- Verifique as credenciais em `application.properties`

### Mobile não conecta na API
- Verifique se o backend está rodando: http://localhost:8080/api/health
- Se estiver no celular físico, ajuste o IP em `mobile/src/services/api.js`
- Celular e PC devem estar na mesma rede Wi-Fi

### Erro "Port 8080 already in use"
- Algum processo está usando a porta 8080
- Windows: `netstat -ano | findstr :8080` e `taskkill /PID <numero> /F`
- Mac/Linux: `lsof -i :8080` e `kill -9 <PID>`

## 📚 Recursos Úteis

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [NativeWind (Tailwind) Docs](https://www.nativewind.dev/)

## 👨‍💻 Desenvolvedores

- Davi - Frontend Lead & Backend
- João - Backend & Design Support
