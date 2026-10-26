# Autenticação dos provedores de IA

As credenciais são próprias de cada organização e ficam cifradas no banco. A tela **IA → Credenciais** não devolve tokens ou chaves depois de gravados.

## OpenAI por assinatura (SIWC)

1. Quem administra a instalação ativa o módulo opcional `login_codex` em **Administração → Sistema → Recursos opcionais**.
2. Um administrador da organização abre **IA → Credenciais**, inicia o Sign in with ChatGPT e autoriza a conta da própria organização.
3. Se o navegador parar no callback `127.0.0.1`, copie o endereço inteiro e cole na tela. A tela mostra a conta vinculada, quando disponível, e a data da última validação.
4. Selecione explicitamente **OpenAI pela assinatura** no modelo/agente. O login e a inferência usam os endpoints públicos SIWC (`/v1/models` e `/v1/responses`); cada inferência é transmitida com `store=false`.

O token de acesso é renovado pelo refresh token quando possível. Uma sessão ausente, revogada, sem acesso ao modelo, limitada ou indisponível **não troca silenciosamente** para uma chave de API. Reconecte a conta ou selecione outro provedor de forma explícita. O catálogo lista apenas modelos que a conta expõe com `visibility: "list"`; a autorização efetiva só fica confirmada após uma inferência concluída.

O recurso é opcional e desligado por padrão. Cada organização conecta a própria conta; não copie tokens do Codex CLI nem compartilhe a mesma sessão entre organizações. Em instalações numa VPS, a conta conectada fica guardada naquela instalação/organização — não é a sessão pessoal do computador de quem opera.

## Anthropic (Claude)

Para chamadas feitas pelo DeskcommCRM, cadastre uma chave da Claude Console em **IA → Credenciais**. Não importamos arquivos ou sessões locais do Claude Code, nem reaproveitamos o OAuth do CLI: essas credenciais são destinadas ao uso do Claude Code e não constituem, por si só, uma integração de servidor autorizada. Os provedores continuam sujeitos às próprias condições, limites e cobrança.

## Referências oficiais

- [Sign in with ChatGPT — visão geral e fluxo open source](https://developers.openai.com/siwc/token-sharing-open-source)
- [SIWC — listagem de modelos e inferência](https://developers.openai.com/siwc/token-sharing-open-source/models-and-inference)
- [Anthropic — autenticação para ferramentas de terceiros](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account)
