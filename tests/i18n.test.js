// Executar: node --test tests/i18n.test.js
import test from 'node:test';
import assert from 'node:assert';
import { INTERFACE, LINGUAS, interfaceDe, linguaValida, pastaDaLingua } from '../src/i18n/interface.js';
import { SITE, siteDe } from '../src/i18n/site.js';
import { WHATSAPP, montarLinkWhatsApp } from '../src/lib/whatsapp.js';

function estrutura(valor) {
  if (Array.isArray(valor)) return valor.map(estrutura);
  if (typeof valor === 'function') return 'função';
  if (valor && typeof valor === 'object') return Object.fromEntries(Object.keys(valor).sort().map((k) => [k, estrutura(valor[k])]));
  return typeof valor;
}

test('as três línguas têm exatamente as mesmas chaves e listas do português', () => {
  assert.deepStrictEqual(LINGUAS, ['pt-BR', 'en', 'es']);
  for (const lingua of LINGUAS) {
    assert.deepStrictEqual(estrutura(INTERFACE[lingua]), estrutura(INTERFACE['pt-BR']), 'interface ' + lingua);
    assert.deepStrictEqual(estrutura(SITE[lingua]), estrutura(SITE['pt-BR']), 'site ' + lingua);
  }
});

test('nenhum texto traduzido ficou vazio', () => {
  const vazios = [];
  const varrer = (valor, caminho) => {
    if (typeof valor === 'string') { if (!valor.trim()) vazios.push(caminho); return; }
    if (valor && typeof valor === 'object') Object.entries(valor).forEach(([k, v]) => varrer(v, caminho + '.' + k));
  };
  for (const lingua of LINGUAS) { varrer(INTERFACE[lingua], lingua); varrer(SITE[lingua], lingua); }
  assert.deepStrictEqual(vazios, []);
});

test('língua desconhecida cai no português; a pasta só existe fora do português', () => {
  assert.strictEqual(linguaValida('fr'), 'pt-BR');
  assert.strictEqual(linguaValida(undefined), 'pt-BR');
  assert.strictEqual(interfaceDe('xx'), INTERFACE['pt-BR']);
  assert.strictEqual(siteDe('xx'), SITE['pt-BR']);
  assert.deepStrictEqual(LINGUAS.map(pastaDaLingua), ['', 'en/', 'es/']);
});

test('o site tem só os três serviços, sem catálogo nem arranjos avulsos', () => {
  for (const lingua of LINGUAS) {
    const t = SITE[lingua];
    assert.deepStrictEqual(Object.keys(t.comum.servicos), ['assinatura', 'eternizacao', 'oficinas'], lingua);
    assert.deepStrictEqual(Object.keys(t.inicio.servicos), ['assinatura', 'eternizacao', 'oficinas'], lingua);
    assert.deepStrictEqual(Object.keys(t.servicos.itens), ['assinatura', 'eternizacao', 'oficinas'], lingua);
    assert.strictEqual(t.contato.topicos.length, 3, lingua);
    for (const pagina of ['catalogo', 'produto', 'pedido', 'arranjos']) assert.strictEqual(t[pagina], undefined, lingua + ': ' + pagina);
  }
});

test('assinatura: os três planos do material do ateliê, com valor mensal e mensagem própria', () => {
  const valores = { 'pt-BR': ['R$ 98,00', 'R$ 176,00', 'R$ 254,00'], en: ['R$ 98.00', 'R$ 176.00', 'R$ 254.00'], es: ['R$ 98,00', 'R$ 176,00', 'R$ 254,00'] };
  for (const lingua of LINGUAS) {
    const { planos, passos, cuidados, meses } = SITE[lingua].assinatura;
    assert.deepStrictEqual(planos.map((p) => p[2]), valores[lingua], lingua);
    planos.forEach(([, , , mensagem], i) => assert.match(mensagem, new RegExp('(Plano|Plan) ' + (i + 1)), lingua));
    assert.strictEqual(passos.length, 4, lingua);
    assert.strictEqual(cuidados.length, 4, lingua);
    assert.strictEqual(meses.length, 3, lingua);
  }
});

test('link do WhatsApp usa o número do ateliê e codifica a mensagem', () => {
  assert.strictEqual(WHATSAPP, '5548991765295');
  assert.strictEqual(montarLinkWhatsApp('Oi, Capim Urbano! Plano 1 & mais?'), 'https://wa.me/5548991765295?text=Oi%2C%20Capim%20Urbano!%20Plano%201%20%26%20mais%3F');
  assert.strictEqual(montarLinkWhatsApp(), 'https://wa.me/5548991765295');
});
