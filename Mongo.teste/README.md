# Sistema de Supermercado com Java e MongoDB Atlas

Um sistema completo para gerenciar produtos de um supermercado, desenvolvido com:
- **Back-end**: Java com Spring Boot
- **Front-end**: HTML, CSS e JavaScript
- **Banco de Dados**: MongoDB Atlas

## 📋 Estrutura do Projeto

```
Mongo.teste/
├── pom.xml                          # Configuração Maven
├── application.properties           # Configuração Spring Boot
├── SupermercadoApplication.java     # Classe principal da aplicação
│
├── Produto.java                     # Modelo de dados
├── ProdutoRepository.java           # Interface de acesso ao banco
├── ProdutoService.java              # Lógica de negócio
├── ProdutoController.java           # Controlador REST API
│
├── index.html                       # Tela de produtos (Tela 1)
├── adicionar.html                   # Tela de adicionar produto (Tela 2)
├── style.css                        # Estilos CSS
├── script.js                        # JavaScript para interatividade
│
└── README.md                        # Este arquivo
```

## 🚀 Como Executar

### Pré-requisitos

1. **Java 17+** - [Baixar Java](https://www.oracle.com/java/technologies/downloads/)
2. **Maven** - [Baixar Maven](https://maven.apache.org/download.cgi)
3. **MongoDB Atlas Account** - [Criar conta](https://www.mongodb.com/cloud/atlas)

### Passo 1: Configurar a Estrutura do Projeto

Crie a seguinte estrutura de pastas em `Mongo.teste`:

```
src/
├── main/
│   ├── java/
│   │   └── com/
│   │       └── supermercado/
│   │           ├── SupermercadoApplication.java
│   │           ├── model/
│   │           │   └── Produto.java
│   │           ├── repository/
│   │           │   └── ProdutoRepository.java
│   │           ├── service/
│   │           │   └── ProdutoService.java
│   │           └── controller/
│   │               └── ProdutoController.java
│   └── resources/
│       └── application.properties
│
├── pom.xml
├── index.html
├── adicionar.html
├── style.css
├── script.js
└── README.md
```

### Passo 2: Copiar os Arquivos Java

1. Crie a pasta `src/main/java/com/supermercado/` com as subpastas `model`, `repository`, `service` e `controller`
2. Coloque os arquivos `.java` nas pastas corretas
3. Coloque `application.properties` em `src/main/resources/`

### Passo 3: Compilar e Executar

```bash
# Na raiz do projeto (onde está pom.xml)
mvn clean install
mvn spring-boot:run
```

Ou, se usar IDE (IntelliJ, Eclipse, VS Code):
- Importe como projeto Maven
- Execute `SupermercadoApplication.java` como aplicação Java

### Passo 4: Acessar o Front-end

1. Abra um navegador
2. Acesse: `http://localhost/index.html` ou abra diretamente o arquivo `index.html`

> **Nota**: O front-end está em arquivos HTML estáticos. Você pode abrir o `index.html` diretamente no navegador.

## 📱 Funcionalidades

### Tela 1: Lista de Produtos
- ✅ Listar todos os produtos
- ✅ Buscar produtos por nome
- ✅ Atualizar lista
- ✅ Excluir produtos
- ✅ Interface responsiva

### Tela 2: Adicionar Produto
- ✅ Formulário para adicionar novo produto
- ✅ Validação de campos
- ✅ Confirmação de sucesso
- ✅ Interface responsiva

## 🔗 API REST

### Endpoints disponíveis:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/produtos` | Lista todos os produtos |
| GET | `/api/produtos/{id}` | Busca um produto por ID |
| POST | `/api/produtos` | Adiciona um novo produto |
| PUT | `/api/produtos/{id}` | Atualiza um produto |
| DELETE | `/api/produtos/{id}` | Remove um produto por ID |
| DELETE | `/api/produtos/nome/{nome}` | Remove um produto por nome |

### Exemplo de requisição POST:

```bash
curl -X POST http://localhost:8080/api/produtos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maçã",
    "preco": 5.50,
    "quantidade": 100
  }'
```

## 🗄️ Banco de Dados

### Credenciais MongoDB Atlas (já configuradas):
```
URI: mongodb+srv://gustavohenriqueoficial2008:26011606GU@gustavocluster.m2uwuj6.mongodb.net/supermercadoDB
Banco: supermercadoDB
Coleção: produtos
```

### Estrutura de um documento:
```json
{
  "_id": ObjectId("..."),
  "nome": "Produto",
  "preco": 10.50,
  "quantidade": 5
}
```

## 🔧 Configurações Importantes

### application.properties
```properties
spring.application.name=supermercado-api
server.port=8080
spring.data.mongodb.uri=mongodb+srv://...
spring.web.cors.allowed-origins=*
```

## 🎨 Personalizar

### Trocar cores
Edite o arquivo `style.css` e altere as variáveis CSS:
```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --success-color: #27ae60;
    --danger-color: #e74c3c;
    ...
}
```

### Trocar credenciais MongoDB
Atualize a URL em `application.properties`:
```properties
spring.data.mongodb.uri=mongodb+srv://seu_usuario:sua_senha@seu_cluster.mongodb.net/seu_banco
```

## 📱 Responsividade

O sistema é totalmente responsivo e funciona em:
- 💻 Desktop (1920px+)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (até 480px)

## 🚨 Troubleshooting

### Erro: "Não consegue conectar ao servidor"
- Verifique se o back-end está rodando em `http://localhost:8080`
- Execute: `mvn spring-boot:run`

### Erro: "Conexão recusada no MongoDB"
- Verifique a URL de conexão em `application.properties`
- Confirme que a rede do MongoDB Atlas está autorizada para seu IP

### CORS Error
- O projeto já está configurado com CORS habilitado
- Se o erro persistir, verifique se a porta do front-end é diferente de 8080

## 📚 Tecnologias Utilizadas

- **Java 17**
- **Spring Boot 3.1.5**
- **Spring Data MongoDB**
- **Lombok**
- **Maven**
- **HTML5**
- **CSS3**
- **JavaScript ES6+**
- **MongoDB Atlas**

## 📝 Licença

Este projeto é de uso educacional.

## 🤝 Suporte

Se encontrar problemas:
1. Verifique se todas as dependências estão instaladas
2. Confirme que o MongoDB Atlas está acessível
3. Verifique os logs do console do navegador (F12)
4. Verifique os logs do back-end (console do Maven)