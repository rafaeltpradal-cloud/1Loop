/**
 * 1Loop em espera (desde 14/12/2026): o foco foi para o Again.
 * Com a pausa ligada: novas contas, checkout e pacotes extras levam para /pausado, e os e-mails automáticos (crons) não saem.
 * Quem já tem conta continua entrando no painel. Para voltar a vender: VENDAS_PAUSADAS=0 na Vercel (ou apague este arquivo e os usos).
 */
export const vendasPausadas = () => process.env.VENDAS_PAUSADAS !== '0';

/** Caminhos de venda e cadastro que a pausa desvia. */
export const CAMINHOS_DE_VENDA = ['/checkout', '/cadastro', '/pagamento', '/bem-vindo', '/api/pacote'];
