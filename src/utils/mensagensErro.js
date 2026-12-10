const MENSAGENS_AUTH = {
  'auth/invalid-credential': 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.',
  'auth/wrong-password': 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.',
  'auth/user-not-found': 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.',
  'auth/email-already-in-use': 'Este e-mail já possui uma conta. Faça login.',
  'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
  'auth/invalid-email': 'Digite um endereço de e-mail válido.',
  'auth/missing-password': 'Digite sua senha.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente novamente.',
  'auth/network-request-failed': 'Sem conexão com a internet. Verifique sua rede.',
}

export function traduzirErroAuth(erro) {
  return MENSAGENS_AUTH[erro?.code] ?? 'Não foi possível realizar a operação. Tente novamente.'
}
