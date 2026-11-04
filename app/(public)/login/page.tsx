import Link from "next/link";

import { EntrarComGoogle } from "@/components/auth/EntrarComGoogle";
import { LoginForm } from "@/components/auth/LoginForm";
import { verifyInviteToken } from "@/lib/auth/invite-token";
import { marcaDaSaida } from "@/lib/branding/saida";
import { idiomaDoVisitante } from "@/lib/i18n/idiomaAnonimo";
import { traduzir } from "@/lib/i18n/dicionario";
import { createClient } from "@/lib/supabase/server";
import { tituloDaTelaPublica } from "@/lib/i18n/titulo-da-tela-publica";

// A aba no idioma do visitante, como o corpo (`lib/i18n/titulo-da-tela-publica.ts`).
export const generateMetadata = () => tituloDaTelaPublica((t) => t("Entrar"));

function mensagemDeErro(error: string | undefined, t: (texto: string) => string) {
  const mensagens: Record<string, string> = {
    link_invalido:
      "Link inválido ou expirado. Peça um novo em Recuperar senha ou refaça o cadastro.",
    convite_invalido:
      "Sua conta foi confirmada, mas o convite não vale mais — ele expirou ou foi emitido para outro e-mail. Peça um novo a quem te convidou. Não criamos uma empresa nova para você, porque não era isso que você estava fazendo.",
    cadastro_por_convite:
      "Sua conta foi confirmada, mas esta instalação aceita cadastro apenas por convite — então não criamos uma empresa para você. Peça um convite a quem administra o sistema; o link dele já traz tudo o que falta.",
    provisionamento:
      "Sua conta foi confirmada, mas houve um erro ao preparar seu ambiente. Tente entrar novamente em instantes.",
    entrada_com_google:
      "Não foi possível concluir a entrada com o Google. Tente novamente — se acontecer de novo, entre com e-mail e senha.",
    entrada_com_google_cancelada:
      "A entrada com o Google foi cancelada antes de terminar. Nada mudou na sua conta.",
    acesso_revogado:
      "O acesso desta conta foi retirado por quem administra o sistema — então não criamos uma empresa nova para você. Se o acesso deveria continuar, peça a quem administra para restaurá-lo; se você está entrando em outra equipe, peça um convite.",
  };
  return error ? mensagens[error] && t(mensagens[error]) : null;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; reset?: string; error?: string }>;
}) {
  const { next, reset, error } = await searchParams;
  const invite = typeof next === "string" ? next.match(/^\/team\/accept-invite\/([^/?#]+)$/)?.[1] : undefined;
  const convite = invite ? verifyInviteToken(invite) : null;
  // Fora da árvore de `app/app/layout.tsx` — sem `IdiomaProvider` do lado do
  // servidor (o cliente já tem o seu, montado em `app/(public)/layout.tsx`).
  // Quase nunca há sessão aqui (é a própria tela de entrar), mas resolve do
  // mesmo jeito por segurança — `user` opcional.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const idioma = await idiomaDoVisitante(
    (user?.user_metadata?.locale as string | undefined) ?? null,
  );
  const t = (texto: string) => traduzir(texto, idioma);
  const marca = await marcaDaSaida(null);
  const erro = mensagemDeErro(error, t);

  return (
    <>
      <header className="mb-7 text-center">
        <h1 className="glass-title">{t("Entrar")}</h1>
        <p className="mt-1 text-sm text-text-muted">{marca.nome}</p>
      </header>
      {reset === "success" && (
        <div
          className="mb-5 rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-sm"
          role="status"
        >
          {t("Senha redefinida com sucesso. Entre com a nova senha.")}
        </div>
      )}
      {error === "template_padrao" ? (
        <div
          className="mb-5 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {t(
            "Este link veio do modelo de e-mail padrão do Supabase, que não fecha o acesso nesta instalação — pedir outro link não resolve. Quem administra o sistema precisa configurar os modelos de e-mail: na nuvem do Supabase, com ",
          )}
          <code>marca-emails.sh</code>
          {t(
            "; num Supabase próprio, apontando GOTRUE_MAILER_TEMPLATES_* para as rotas /email-templates/ do app.",
          )}
        </div>
      ) : erro ? (
        <div
          className="mb-5 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {erro}
        </div>
      ) : null}
      <LoginForm next={next} email={convite?.email} />
      <EntrarComGoogle next={next} />
      <footer className="mt-6 space-y-2 text-center text-sm">
        <p>
          <Link
            href="/login/forgot"
            className="text-text-muted underline underline-offset-4 transition-colors hover:text-primary"
          >
            {t("Esqueci minha senha")}
          </Link>
        </p>
        <p className="text-text-muted">
          {t("Não tem conta?")}{" "}
          <Link
            href={convite && invite ? `/signup?invite=${encodeURIComponent(invite)}` : "/signup"}
            className="font-medium text-primary underline underline-offset-4"
          >
            {t("Criar conta")}
          </Link>
        </p>
      </footer>
    </>
  );
}
