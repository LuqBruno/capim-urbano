/* Número do ateliê e montagem dos links do WhatsApp: o único lugar do site com o número. */
export const WHATSAPP = '5548991765295';

export const montarLinkWhatsApp = (mensagem = '') =>
  'https://wa.me/' + WHATSAPP + (mensagem ? '?text=' + encodeURIComponent(mensagem) : '');
