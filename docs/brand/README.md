# Marca

## Símbolo e logotipo Lyvin CRM

| Arquivo | O que é |
|---|---|
| `lyvin-logo.svg` | Logotipo para fundo claro, com símbolo geométrico azul e o nome Lyvin CRM. |
| `lyvin-logo-dark.svg` | Versão para fundo escuro, com contraste ajustado. |

O nome é texto SVG para manter o arquivo leve e adaptável.

Os READMEs em português, inglês e espanhol exibem estes arquivos. O app usa o nome
configurado para a instalação; não serve estes SVGs como marca de clientes que ativaram
white-label.

Os READMEs (pt, en, es) trocam entre as versões clara e escura conforme o tema do GitHub.

Prova pela tela (2026-09-08, Supabase local fresco do `baseline.sql`, marca sem configurar):

Estas capturas registram a identidade visual anterior e servem como evidência histórica;
os logotipos atuais do Lyvin CRM estão nos dois SVGs listados acima.

| Imagem | O que mostra |
|---|---|
| `evidence/marca/crm-login-claro.png` | Fachada de entrada com o logotipo, tema claro |
| `evidence/marca/crm-login-escuro.png` | A mesma fachada no escuro: sálvia clara e nome em creme |
| `evidence/marca/crm-sidebar-aberta.png` | Barra lateral aberta com o logotipo |
| `evidence/marca/crm-sidebar-aberta-escura.png` | Barra aberta no escuro |
| `evidence/marca/crm-sidebar-recolhida.png` | Barra recolhida (64px) só com o símbolo |
| `evidence/marca/crm-sidebar-recolhida-escura.png` | Barra recolhida no escuro |
| `evidence/marca/favicon-produto.png` | `/icon` gerado em runtime com o símbolo |
| `evidence/marca/crm-login-revendedor.png` | Controle negativo: com `platform_branding.app_name` gravado, a fachada fica sem o desenho |
| `evidence/marca/favicon-revendedor.png` | Controle negativo: o favicon volta à inicial sobre a cor de destaque |
| `evidence/marca/lp-cabecalho.png` | Captura histórica do cabeçalho do site antigo |
| `evidence/marca/lp-rodape.png` | Rodapé da LP com o símbolo |

## Social preview (Open Graph)

`og-social-preview.png` — 1774×887, proporção 2:1, é a imagem que aparece quando um link do
repositório é compartilhado no X, LinkedIn, WhatsApp, Slack ou Discord.

**Como aplicar:** GitHub → Settings → General → *Social preview* → Upload.
Não existe endpoint público na API para isso; é upload pela interface.

**Como regerar** (depois de mudar posicionamento, chips ou paleta):

```bash
# edite docs/brand/og-card.html, depois:
node -e '
import("@playwright/test").then(async ({ chromium }) => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2 });
  await p.goto("file://" + process.cwd() + "/docs/brand/og-card.html", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "docs/brand/og-social-preview.png" });
  await b.close();
});'
```

A fonte fica versionada de propósito: card cuja origem se perde vira arte que
ninguém consegue atualizar quando o posicionamento muda — e aí ou envelhece
mentindo, ou é refeito do zero com outra identidade.

## Regras da arte

- Paleta lida de `app/globals.css` (azul `#1677ff`, azul escuro `#17243b`). O card usa a identidade real do produto, não uma criada para ele.
- Tipografia: Atkinson Hyperlegible (títulos) + IBM Plex Mono (rótulos), as
  mesmas da aplicação.
- O painel direito é a doutrina do sistema vivo virando imagem: o rastro que uma
  demanda deixa ao atravessar o sistema, terminando no follow-up — o mecanismo
  anti-morte. É o argumento do produto mostrado, não adjetivado.
- Card de compartilhamento **sempre** carrega o logotipo Lyvin CRM, inline no HTML.
