"use client";

import { useState } from "react";

import { useT } from "@/hooks/i18n/useT";
import { useIdioma } from "@/lib/i18n/IdiomaProvider";
import { fusoDoNavegador } from "@/lib/tempo/fuso-do-navegador";
import { Button } from "@/components/ui/button";
import { signInWithGoogle } from "@/app/actions/auth/signInWithGoogle";
import { AvisoSemResposta, useEnvioComTeto } from "@/components/auth/teto-da-espera";

/**
 * O botão "Entrar com Google" — o mesmo no login e no cadastro.
 *
 * O cadastro passa `convite` porque a volta não tem como saber que a pessoa
 * veio de um convite: o Google não devolve nada nosso além do que pusermos na
 * URL de retorno (ver `lib/auth/entrada-com-google.ts`).
 *
 * No sucesso a action devolve a URL do `/authorize` e quem sai para o Google
 * é esta tela, com `window.location.assign` — carga completa. O `redirect()`
 * da action virava navegação interna do Next quando o Supabase responde no
 * mesmo domínio do app, e a tela ficava parada (ver `signInWithGoogle.ts`).
 * O que pode voltar é a recusa, e ela é mostrada aqui mesmo, embaixo do botão,
 * para não perder o que a pessoa já tinha digitado no formulário.
 */
export function EntrarComGoogle({ next, convite }: { next?: string; convite?: string }) {
  const t = useT();
  const idioma = useIdioma();
  const { pendente: isPending, semResposta, enviar } = useEnvioComTeto();
  const [erro, setErro] = useState<string | null>(null);
  // O navegador ainda está trocando de página: o botão não volta a ser clicável.
  const [saindo, setSaindo] = useState(false);

  const onClick = () => {
    setErro(null);
    // O idioma desta tela e o fuso do navegador vão junto: se a volta for um
    // primeiro acesso, a empresa nasce com eles (`lib/auth/perfil-da-empresa-nova.ts`).
    void enviar(() => signInWithGoogle({ next, convite, idioma, fuso: fusoDoNavegador() }), (res) => {
      if (res.ok) {
        setSaindo(true);
        window.location.assign(res.url);
        return;
      }

      setErro(
        res.error === "google_indisponivel"
          ? t(
              "O Google não está habilitado nesta instalação. Entre com e-mail e senha, ou peça a quem administra para habilitá-lo.",
            )
          : t("Não foi possível falar com o Google agora. Tente novamente em instantes."),
      );
    });
  };

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">{t("ou")}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      {erro && (
        <div
          className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {erro}
        </div>
      )}
      {semResposta && <AvisoSemResposta />}
      <Button
        type="button"
        variant="outline"
        className="flex w-full items-center justify-center gap-2.5 border-border/80 bg-surface/50 py-2.5 font-medium shadow-xs backdrop-blur-md transition-all hover:border-primary/40 hover:bg-surface/80 hover:text-foreground"
        disabled={isPending || saindo}
        onClick={onClick}
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        <span>{isPending || saindo ? t("Abrindo o Google...") : t("Entrar com Google")}</span>
      </Button>
    </div>
  );
}
