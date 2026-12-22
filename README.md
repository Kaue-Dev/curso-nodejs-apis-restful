<div align="center">

# API de usuários

Projeto de estudo de APIs REST com Node.js, Express e TypeScript.
Os dados ficam na coleção `users` do Cloud Firestore.

![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-357a38?logo=nodedotjs&logoColor=white)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Express 5](https://img.shields.io/badge/Express-5-252525?logo=express&logoColor=white)
![Cloud Firestore](https://img.shields.io/badge/Cloud-Firestore-ffca28?logo=firebase&logoColor=222222)

[Execução local](#execução-local) · [Rotas](#rotas) · [Exemplo com curl](#exemplo-com-curl) · [Código](#código)

</div>

> [!IMPORTANT]
> A API ainda não exige autenticação nem valida os campos recebidos. Use um projeto Firebase de desenvolvimento com dados fictícios e mantenha o servidor em uma rede de confiança.

## Execução local

Você precisa do **Node.js 22 ou superior**, do **Bun** e de um projeto Firebase com o banco de dados padrão do **Cloud Firestore** criado.

### 1. Instale as dependências

```bash
git clone https://github.com/Kaue-Dev/curso-nodejs-apis-restful.git
cd curso-nodejs-apis-restful
bun install --frozen-lockfile
```

### 2. Configure o Firebase

No [Console do Firebase](https://console.firebase.google.com/), abra **Configurações do projeto → Contas de serviço**. Para usar uma chave local, gere uma chave privada do Firebase Admin SDK e salve o JSON como `firebase-admin-sdk.json` na raiz do projeto.

Crie um arquivo `.env` ao lado do `package.json` com esta linha:

```dotenv
GOOGLE_APPLICATION_CREDENTIALS=./firebase-admin-sdk.json
```

O [`.gitignore`](.gitignore) já exclui esses dois arquivos. Mantenha a chave privada fora do Git. O Firestore cria a coleção `users` no primeiro cadastro.

### 3. Inicie a API

```bash
bun run dev
```

O Bun executa o script de desenvolvimento. O `tsc-watch` compila o TypeScript e reinicia o Node.js após cada compilação bem-sucedida.

Abra [localhost:3000/users](http://localhost:3000/users) para conferir a conexão. Se a coleção estiver vazia, a resposta será `[]`.

## Rotas

Use o ID de documento gerado pelo Firestore no lugar de `:id`. Para **POST** e **PUT**, envie um objeto JSON com `name` e `email`.

| Método | Caminho | Resposta de sucesso |
| :--- | :--- | :--- |
| **GET** | `/users` | Lista de usuários com seus IDs |
| **GET** | `/users/:id` | Objeto com o ID e os dados do usuário |
| **POST** | `/users` | ID do novo documento em texto |
| **PUT** | `/users/:id` | `Usuário alterado com sucesso!` |
| **DELETE** | `/users/:id` | `Usuário deletado com sucesso!` |

> [!NOTE]
> **Quando o ID não existe**, o GET retorna apenas o campo `id`, o PUT cria um documento e o DELETE confirma a operação. As três rotas retornam HTTP 200 nesse caso. O PUT substitui o documento inteiro pelos campos `name` e `email`.

## Exemplo com curl

Execute os comandos no mesmo terminal Bash. O primeiro comando guarda o ID retornado pelo cadastro para que as operações seguintes usem apenas o documento de teste.

```bash
base=http://localhost:3000/users
id=$(curl -fsS "$base" -H 'Content-Type: application/json' \
  -d '{"name":"Ana Silva","email":"ana@example.com"}') &&
  echo "Usuário criado com ID $id"
```

Depois de confirmar que o cadastro retornou um ID, consulte, atualize e remova o usuário:

```bash
curl -fsS "$base/${id:?ID ausente}"

curl -fsS -X PUT "$base/${id:?ID ausente}" \
  -H 'Content-Type: application/json' \
  -d '{"name":"Ana Costa","email":"ana.costa@example.com"}'

curl -fsS "$base/${id:?ID ausente}"

curl -fsS -X DELETE "$base/${id:?ID ausente}"
```

No **Postman**, use **Body → raw → JSON** para enviar os mesmos dados. Copie o texto da resposta do POST e cole no lugar de `:id` nas próximas requisições.

## Código

| Arquivo | Responsabilidade |
| :--- | :--- |
| [src/index.ts](src/index.ts) | Inicializa o Firebase Admin e abre o servidor na porta 3000. |
| [src/routes/index.ts](src/routes/index.ts) | Configura a leitura de JSON e registra as rotas. |
| [src/routes/users.route.ts](src/routes/users.route.ts) | Associa cada método HTTP à função do controller. |
| [src/controllers/users.controller.ts](src/controllers/users.controller.ts) | Consulta e altera os documentos no Firestore e envia as respostas HTTP. |

Para conferir os tipos sem gerar arquivos em `lib/`, execute `bunx tsc --noEmit`.
