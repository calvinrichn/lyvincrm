/**
 * Feriados nacionais de Moçambique (datas fixas), em ISO `AAAA-MM-DD`.
 *
 * Lista oficial de feriados nacionais fixos: 1 jan (Fraternidade Universal),
 * 3 fev (Heróis Moçambicanos), 7 abr (Mulher Moçambicana), 1 mai
 * (Trabalhador), 25 jun (Independência), 7 set (Vitória), 25 set (Forças
 * Armadas), 4 out (Paz e Reconciliação), 25 dez (Família).
 *
 * Quando um feriado cai ao domingo, a lei moçambicana passa o descanso para a
 * segunda-feira seguinte; essa segunda entra aqui também, porque o uso desta
 * lista é contar DIAS ÚTEIS (prazos), e nessa segunda ninguém trabalha.
 *
 * ⚠️ Não revisado por jurista — fixado em 2026-11-04 a pedido do dono para
 * pôr o produto focado em Moçambique. Confirmar antes de usar em prazo legal.
 */
import { PRIMEIRO_ANO_COBERTO, ULTIMO_ANO_COBERTO } from "./holidays-pt";

const FIXOS = ["01-01", "02-03", "04-07", "05-01", "06-25", "09-07", "09-25", "10-04", "12-25"];

function feriadosDeMocambiqueDoAno(ano: number): string[] {
  const dias: string[] = [];
  for (const md of FIXOS) {
    const iso = `${ano}-${md}`;
    dias.push(iso);
    const data = new Date(`${iso}T12:00:00Z`);
    if (data.getUTCDay() === 0) {
      data.setUTCDate(data.getUTCDate() + 1);
      dias.push(data.toISOString().slice(0, 10));
    }
  }
  return dias;
}

export const HOLIDAYS_MZ_ISO: string[] = (() => {
  const lista: string[] = [];
  for (let ano = PRIMEIRO_ANO_COBERTO; ano <= ULTIMO_ANO_COBERTO; ano++) {
    lista.push(...feriadosDeMocambiqueDoAno(ano));
  }
  return lista;
})();
