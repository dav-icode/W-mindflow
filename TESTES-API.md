# 🧪 TESTANDO A API

Exemplos de como testar seus endpoints usando **curl**, **Postman** ou **Insomnia**.

---

## 📝 ENDPOINTS DE EXEMPLO

### 1. Health Check (já funciona)

**GET** `/api/health`

```bash
curl http://localhost:8080/api/health
```

**Resposta esperada:**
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

---

## 💡 EXEMPLO: Como criar um endpoint de Usuários

### 1. Criar o DTO (Data Transfer Object)

**Arquivo:** `backend/src/main/java/com/notionapp/backend/dto/UserDTO.java`

```java
package com.notionapp.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String email;
    private String nome;
}
```

### 2. Criar o Service

**Arquivo:** `backend/src/main/java/com/notionapp/backend/service/UserService.java`

```java
package com.notionapp.backend.service;

import com.notionapp.backend.dto.UserDTO;
import com.notionapp.backend.model.User;
import com.notionapp.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public List<UserDTO> listarTodos() {
        return userRepository.findAll().stream()
            .map(this::converterParaDTO)
            .collect(Collectors.toList());
    }

    public UserDTO buscarPorId(Long id) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        return converterParaDTO(user);
    }

    public UserDTO criar(UserDTO userDTO) {
        User user = new User();
        user.setEmail(userDTO.getEmail());
        user.setNome(userDTO.getNome());
        user.setPassword("senha123"); // TODO: Hash da senha
        
        User userSalvo = userRepository.save(user);
        return converterParaDTO(userSalvo);
    }

    private UserDTO converterParaDTO(User user) {
        return new UserDTO(user.getId(), user.getEmail(), user.getNome());
    }
}
```

### 3. Criar o Controller

**Arquivo:** `backend/src/main/java/com/notionapp/backend/controller/UserController.java`

```java
package com.notionapp.backend.controller;

import com.notionapp.backend.dto.ResponseDTO;
import com.notionapp.backend.dto.UserDTO;
import com.notionapp.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<ResponseDTO<List<UserDTO>>> listarTodos() {
        List<UserDTO> users = userService.listarTodos();
        return ResponseEntity.ok(ResponseDTO.success("Usuários listados com sucesso", users));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO<UserDTO>> buscarPorId(@PathVariable Long id) {
        UserDTO user = userService.buscarPorId(id);
        return ResponseEntity.ok(ResponseDTO.success(user));
    }

    @PostMapping
    public ResponseEntity<ResponseDTO<UserDTO>> criar(@RequestBody UserDTO userDTO) {
        UserDTO userCriado = userService.criar(userDTO);
        return ResponseEntity.ok(ResponseDTO.success("Usuário criado com sucesso", userCriado));
    }
}
```

### 4. Testar os Endpoints

#### Criar um usuário (POST)

```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "davi@test.com",
    "nome": "Davi"
  }'
```

**Resposta:**
```json
{
  "success": true,
  "message": "Usuário criado com sucesso",
  "data": {
    "id": 1,
    "email": "davi@test.com",
    "nome": "Davi"
  }
}
```

#### Listar todos os usuários (GET)

```bash
curl http://localhost:8080/api/users
```

**Resposta:**
```json
{
  "success": true,
  "message": "Usuários listados com sucesso",
  "data": [
    {
      "id": 1,
      "email": "davi@test.com",
      "nome": "Davi"
    }
  ]
}
```

#### Buscar usuário por ID (GET)

```bash
curl http://localhost:8080/api/users/1
```

**Resposta:**
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 1,
    "email": "davi@test.com",
    "nome": "Davi"
  }
}
```

---

## 🎨 USANDO POSTMAN OU INSOMNIA (RECOMENDADO)

### Postman
1. Download: https://www.postman.com/downloads/
2. Criar nova requisição
3. Selecionar método (GET, POST, PUT, DELETE)
4. Inserir URL: `http://localhost:8080/api/users`
5. Se for POST/PUT, adicionar JSON no Body → raw → JSON

### Insomnia
1. Download: https://insomnia.rest/download
2. Mesmos passos do Postman

**Vantagens:**
- Interface gráfica fácil
- Salva suas requisições
- Fácil de testar JSON complexo
- Mostra resposta formatada

---

## 📋 PADRÃO DE RESPOSTA DA API

Todas as APIs devem retornar no formato `ResponseDTO`:

### Sucesso
```json
{
  "success": true,
  "message": "Mensagem descritiva",
  "data": { /* seus dados aqui */ }
}
```

### Erro
```json
{
  "success": false,
  "message": "Descrição do erro",
  "data": null
}
```

---

## 🔄 WORKFLOW COMPLETO

1. **Criar Model** (entidade do banco)
   - `@Entity`, `@Table`, `@Id`, etc.

2. **Criar Repository** (acesso ao banco)
   - Interface que extende `JpaRepository`

3. **Criar DTO** (dados que vão e voltam da API)
   - Sem senha, sem dados sensíveis

4. **Criar Service** (lógica de negócio)
   - Validações, transformações, regras

5. **Criar Controller** (endpoints REST)
   - `@GetMapping`, `@PostMapping`, etc.

6. **Testar** no Postman/Insomnia

7. **Commit e Push** para o GitHub

---

## 🎯 DICAS IMPORTANTES

### Para Backend

- **Sempre** retorne `ResponseDTO`
- **Sempre** trate exceções
- **Use** DTOs, nunca retorne a entidade direto
- **Valide** os dados de entrada
- **Teste** cada endpoint antes de fazer commit

### Para Testar

- Use Postman ou Insomnia (mais fácil que curl)
- Salve suas requisições para reusar
- Teste os casos de erro também (ID inexistente, etc)

### Padrão de Nomenclatura

- **Models:** `User`, `Nota`, `Tarefa`
- **DTOs:** `UserDTO`, `NotaDTO`, `TarefaDTO`
- **Controllers:** `UserController`, `NotaController`
- **Services:** `UserService`, `NotaService`
- **Repositories:** `UserRepository`, `NotaRepository`

---

## 📱 TESTANDO NO MOBILE

Depois que o endpoint estiver funcionando no Postman:

```javascript
// mobile/src/services/api.js
import api from './services/api';

// Listar usuários
const listarUsuarios = async () => {
  try {
    const response = await api.get('/users');
    console.log(response.data);
    return response.data.data; // array de usuários
  } catch (error) {
    console.error('Erro:', error);
  }
};

// Criar usuário
const criarUsuario = async (nome, email) => {
  try {
    const response = await api.post('/users', {
      nome,
      email
    });
    return response.data.data; // usuário criado
  } catch (error) {
    console.error('Erro:', error);
  }
};
```

---

## ✅ CHECKLIST DE TESTE

Para cada endpoint que criar:

- [ ] Funciona no Postman/Insomnia
- [ ] Retorna `ResponseDTO` corretamente
- [ ] Trata erro quando ID não existe
- [ ] Valida dados de entrada
- [ ] Testado no mobile (quando conectar frontend)
- [ ] Documentado (comentários no código)
- [ ] Commit feito com mensagem clara

---

Boa codagem! 🚀
