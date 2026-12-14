import Inicio from './Inicio.astro';
import Servicos from './Servicos.astro';
import Assinatura from './Assinatura.astro';
import Eternizacao from './Eternizacao.astro';
import Oficinas from './Oficinas.astro';
import Contato from './Contato.astro';

export const PAGINAS = {
  index: Inicio,
  servicos: Servicos,
  'assinatura-floral': Assinatura,
  'eternizacao-de-flores': Eternizacao,
  'oficinas-florais': Oficinas,
  contato: Contato
};
