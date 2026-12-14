# 📚 nodejs-lib — Contador de Palavras Duplicadas

Ferramenta de linha de comando (CLI) feita em **Node.js** que lê um arquivo de texto, analisa cada parágrafo e identifica as **palavras repetidas**. O resultado vai para um arquivo `resultado.txt` na pasta de destino que você escolher.

> 🎓 Projeto desenvolvido no curso **[JavaScript com Node.js: criando sua primeira biblioteca](https://cursos.alura.com.br/app/course/javascript-node-js-criando-primeira-biblioteca)** da [Alura](https://www.alura.com.br/).

---

## ✨ Funcionalidades

- Lê arquivos de texto do sistema de arquivos com o módulo nativo `fs`
- Separa o texto em parágrafos e conta quantas vezes cada palavra aparece
- Ignora palavras com menos de 3 caracteres e remove a pontuação
- Lista as palavras duplicadas de cada parágrafo
- Salva o resultado em `resultado.txt`
- Interface de terminal com [Commander](https://github.com/tj/commander.js) e mensagens coloridas com [Chalk](https://github.com/chalk/chalk)

## 🛠️ Tecnologias

- [Node.js](https://nodejs.org/) (ES Modules)
- [commander](https://www.npmjs.com/package/commander): criação de comandos de terminal
- [chalk](https://www.npmjs.com/package/chalk): estilização da saída no terminal

## 📁 Estrutura do projeto

```
nodejs-lib/
├── arquivos/              # Textos de exemplo para processar
│   ├── texto-aprendizado.txt
│   ├── texto-kanban.txt
│   └── texto-web.txt
├── resultados/            # Pasta sugerida para salvar os resultados
├── src/
│   ├── cli.js             # Ponto de entrada da CLI (Commander + Chalk)
│   ├── index.js           # Lógica de contagem de palavras
│   ├── helpers.js         # Montagem do texto de saída
│   └── errors/
│       └── funcoesErro.js # Tratamento de erros
└── package.json
```

## 🚀 Como usar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 20 ou superior recomendada)

### Instalação

```bash
git clone <url-do-repositorio>
cd nodejs-lib
npm install
```

### Execução

```bash
node src/cli.js --texto <caminho-do-arquivo> --destino <pasta-de-destino>
```

| Opção                    | Descrição                                   |
| ------------------------ | ------------------------------------------- |
| `-t, --texto <string>`   | Caminho do texto a ser processado           |
| `-d, --destino <string>` | Caminho da pasta onde o resultado é salvo   |
| `-V, --version`          | Exibe a versão                              |
| `-h, --help`             | Exibe a ajuda                               |

### Exemplo

```bash
node src/cli.js -t ./arquivos/texto-web.txt -d ./resultados
```

Isso gera o arquivo `resultados/resultado.txt` neste formato:

```
palavras duplicadas no paragrafo 1: palavra1, palavra2
palavras duplicadas no paragrafo 2: palavra3
...
```

## 🧠 O que aprendi no curso

- Praticar lógica de programação com JavaScript resolvendo um problema real
- Criar meus próprios comandos para rodar no terminal
- Entender o que são **promessas** e como trabalhar com código assíncrono em JavaScript
- Usar bibliotecas nativas do Node.js (`fs`, `path`) para interagir com o sistema de arquivos
- Importar e usar métodos de repositórios de código aberto (npm)

## 📄 Licença

Projeto sob a licença ISC, criado para fins de estudo.
