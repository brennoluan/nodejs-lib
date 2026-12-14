import fs from 'fs';
import { contaPalavras } from './index.js';
import trataErrors from './errors/funcoesErro.js';

const caminhoArquivo = process.argv;
const link = caminhoArquivo[2];

fs.readFile(link, 'utf-8', (erro, texto) => {
  try {
    if (erro) throw erro;
    contaPalavras(texto);
  } catch (erro) {
    trataErrors(erro);
  }
});
