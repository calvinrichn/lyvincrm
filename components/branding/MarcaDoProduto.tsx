import { cn } from "@/lib/utils";

/**
 * A marca do PRODUTO desenhada em SVG inline — o que a tela mostra quando
 * ninguém configurou marca própria (`marcaEhADoProduto`, em `lib/branding.ts`).
 *
 * Inline, e não `<img src="/algo.svg">`, por três motivos:
 *  - as cores seguem o TEMA: sálvia mais clara e nome em creme no escuro, como
 *    a régua do produto já define — um arquivo estático teria uma cor só;
 *  - nada em `public/`: um `.svg` fixo ali seria servido na instalação de um
 *    revendedor que configurou a marca dele;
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

/** Símbolo azul enviado pelo dono do produto, desenhado em SVG transparente. */
export function SimboloDoProduto({ nome, className, decorativo = false }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("shrink-0", CLASSES_DE_COR.simbolo, "text-[#1677ff] dark:text-[#3487ff]", className)}
      {...acessibilidade(nome, decorativo)}
    >
      <path d="M25 10 46 29v35h37L67 82H25z" fill="currentColor" />
    </svg>
  );
}

/**
 * Marca padrão completa. Fundo sempre transparente; nome acompanha a marca
 * configurada pela instalação.
 */
export function LogotipoDoProduto({ nome, className, decorativo = false }: Props) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-[#17243b] dark:text-[#f3f6fc]",
        className,
      )}
      {...acessibilidade(nome, decorativo)}
    >
      <SimboloDoProduto nome={nome} decorativo className="h-7 w-7 text-[#1677ff] dark:text-[#3487ff]" />
      <span>{nome}</span>
    </span>
  );
}
