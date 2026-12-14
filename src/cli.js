import fs from 'fs';
import { contaPalavras } from './index.js';
import trataErrors from './errors/funcoesErro.js';
import { montaSaidaArquivo } from './helpers.js';

const caminhoArquivo = process.argv;
const link = caminhoArquivo[2];
const endereco = caminhoArquivo[3];

fs.readFile(link, 'utf-8', (erro, texto) => {
  try {
    if (erro) throw erro;
    const resultado = contaPalavras(texto);
    criarESalvaArquivo(resultado, endereco);
  } catch (erro) {
    trataErrors(erro);
  }
});

async function criarESalvaArquivo(listaPalavras, endereco) {
  const arquivoNovo = `${endereco}/resultado.txt`;
  const textoPalavras = montaSaidaArquivo(listaPalavras);
  await fs.promises
    .writeFile(arquivoNovo, textoPalavras)
    .then(() => {
      console.log('arquivo criado');
    })
    .catch((erro) => {
      console.log('Erro ao criar arquivo:', erro);
    })
    .finally(() => {
      console.log('operacao finalizada');
    });
}
