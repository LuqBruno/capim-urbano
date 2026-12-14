export const LINGUAS = ['pt-BR', 'en', 'es'];
export const LINGUA_PADRAO = 'pt-BR';
export const NOMES_LINGUAS = { 'pt-BR': 'Português', en: 'English', es: 'Español' };
export const SIGLAS_LINGUAS = { 'pt-BR': 'PT', en: 'EN', es: 'ES' };

export const linguaValida = (lingua) => (LINGUAS.includes(lingua) ? lingua : LINGUA_PADRAO);
export const pastaDaLingua = (lingua) => (linguaValida(lingua) === LINGUA_PADRAO ? '' : lingua + '/');

/* Textos montados pelos scripts no navegador (menu e varal de fotos). */
export const INTERFACE = {
  'pt-BR': {
    tela: {
      abrirMenu: 'Abrir menu',
      fecharMenu: 'Fechar menu',
      pausar: 'Pausar a passagem automática',
      continuar: 'Continuar a passagem automática',
      fotoAnterior: 'Foto anterior',
      proximaFoto: 'Próxima foto',
      carrossel: 'carrossel',
      fotoDoVaral: (i, n, titulo) => 'Foto ' + i + ' de ' + n + (titulo ? ': ' + titulo : '')
    }
  },
  en: {
    tela: {
      abrirMenu: 'Open menu',
      fecharMenu: 'Close menu',
      pausar: 'Pause automatic slideshow',
      continuar: 'Resume automatic slideshow',
      fotoAnterior: 'Previous photo',
      proximaFoto: 'Next photo',
      carrossel: 'carousel',
      fotoDoVaral: (i, n, titulo) => 'Photo ' + i + ' of ' + n + (titulo ? ': ' + titulo : '')
    }
  },
  es: {
    tela: {
      abrirMenu: 'Abrir menú',
      fecharMenu: 'Cerrar menú',
      pausar: 'Pausar el pase automático',
      continuar: 'Reanudar el pase automático',
      fotoAnterior: 'Foto anterior',
      proximaFoto: 'Foto siguiente',
      carrossel: 'carrusel',
      fotoDoVaral: (i, n, titulo) => 'Foto ' + i + ' de ' + n + (titulo ? ': ' + titulo : '')
    }
  }
};

export const interfaceDe = (lingua) => INTERFACE[linguaValida(lingua)];
