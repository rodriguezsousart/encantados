/** Hash simples para demo (PWA local — sem backend) */
export const hashSenha = (senha) => {
  let h = 5381;
  for (let i = 0; i < senha.length; i += 1) {
    h = (h * 33) ^ senha.charCodeAt(i);
  }
  return `enc_${(h >>> 0).toString(16)}`;
};

export const SENHA_PADRAO_DEMO = '123456';
export const SENHA_PADRAO_HASH = hashSenha(SENHA_PADRAO_DEMO);
