import { cn } from "@/lib/utils";

/**
 * A marca do PRODUTO desenhada em SVG inline — o que a tela mostra quando
 * ninguém configurou marca própria (`marcaEhADoProduto`, em `lib/branding.ts`).
 *
 * Inline, e não `<img src="/algo.svg">`, por três motivos:
 *  - as cores seguem o TEMA: sálvia mais clara e nome em creme no escuro, como
 *    a régua do produto já define — um arquivo estático teria uma cor só;
 *  - nada em `public/`: um `.svg` fixo ali seria servido na instalação de um
 *    revendedor que configurou a marca dele (ver `lib/branding/desenho.ts`);
 *  - a barra lateral já usa `<img>` para o logo CONFIGURADO, e o e2e
 *    `marca-logo.spec.ts` mede "barra sem `<img>`" como "sem logo do
 *    revendedor". Um `<img>` do produto ali faria a spec medir a coisa errada.
 *
 * O texto alternativo é o `nome` que a tela já resolveu — nunca uma string
 * fixa, para que a catraca de marca (`tests/unit/branding.test.ts`) continue
 * contando ZERO ocorrências fora de `lib/branding.ts`.
 */

type Props = {
  readonly nome: string;
  readonly className?: string;
  /** `true` quando o texto ao lado já nomeia a marca — evita ler duas vezes. */
  readonly decorativo?: boolean;
};

const SIMBOLO_CLARO_ESCURO = "fill-[#1677ff] dark:fill-[#3487ff]";
const NOME_CLARO_ESCURO = "fill-[#17243b] dark:fill-[#f3f6fc]";
const SUFIXO_CLARO_ESCURO = "fill-[#68758a] dark:fill-[#a2aec1]";

// As classes acima repetem os hexes de `CORES_DA_MARCA` porque o Tailwind só
// gera utilitário para valor LITERAL no fonte. Quem impede os dois de divergirem
// é `tests/unit/marca-do-produto.test.tsx`, que compara as classes à paleta —
// e não uma asserção em runtime: um throw aqui derrubaria a casca inteira.
export const CLASSES_DE_COR = {
  simbolo: SIMBOLO_CLARO_ESCURO,
  nome: NOME_CLARO_ESCURO,
  sufixo: SUFIXO_CLARO_ESCURO,
} as const;

function acessibilidade(nome: string, decorativo: boolean) {
  return decorativo
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": nome } as const);
}

/**
 * O símbolo sozinho foi RETIRADO do produto Lyvin (pedido do dono, 2026-11-04):
 * o quadrado com o "L" não aparece em tela nenhuma. Mantém-se a assinatura para
 * os chamadores (barra recolhida, admin, onboarding) não precisarem de ramo
 * próprio — devolver `null` é a decisão, num sítio só.
 */
export function SimboloDoProduto(_props: Props) {
  return null;
}

/**
 * Só o nome, em TEXTO — barra aberta e fachada de entrada.
 *
 * Até 2026-11-04 eram letras desenhadas ("Lyvin" + "CRM", separadas). O dono
 * pediu o nome "LyvinCRM" em tudo: escrever o `nome` resolvido garante que o
 * logotipo diz exatamente o que a instalação configurou, sem desenho para
 * divergir dele.
 */
export function LogotipoDoProduto({ nome, className, decorativo = false }: Props) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center text-lg font-bold tracking-tight text-[#17243b] dark:text-[#f3f6fc]",
        className,
      )}
      {...acessibilidade(nome, decorativo)}
    >
      {nome}
    </span>
  );
}
