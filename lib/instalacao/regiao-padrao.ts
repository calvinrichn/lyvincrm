/**
 * A região com que nasce uma organização nova no Lyvin CRM.
 *
 * O Lyvin CRM é focado em Moçambique (decisão do dono, 2026-11-04). As colunas
 * de `organizations` trazem os padrões do upstream brasileiro (BRL,
 * America/Sao_Paulo, país nulo = Brasil); em vez de mudar o schema, quem cria
 * a organização grava estes valores. Tudo continua editável em Configurações.
 *
 * `locale` fica de fora: a interface ainda não tem português de Moçambique
 * nem de Portugal, e `pt-BR` é o português disponível.
 */
export const REGIAO_PADRAO = {
  country: "MZ",
  currency: "MZN",
  timezone: "Africa/Maputo",
} as const;
