import fs from 'fs';
import { contaPalavras } from './index.js';
import trataErrors from './errors/funcoesErro.js';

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
  const textoPalavras = JSON.stringify(listaPalavras);
  try {
    await fs.promises.writeFile(arquivoNovo, textoPalavras);
    console.log('arquivo criado');
  } catch (erro) {
    throw erro;
  }
}
