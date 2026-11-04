# Vidro em `@layer components` — medidas (2026-10-31)

Medido com `medir_login.py` (Camoufox, `getComputedStyle`/`getBoundingClientRect`), não a olho.

| | antes | depois |
|---|---|---|
| `#email` padding-left | 16px | 40px |
| ícone termina em | 28px | 28px |
| ícone sobrepõe o texto | sim | não |
| font-size no mobile | 14px | 16px (sem zoom de foco no iPhone) |
| `<main>` com fundo de vidro | não (só o login tinha cartão) | sim, em todas as telas públicas |
| scroll horizontal no mobile | não | não |

Causa: `.glass-input` e os outros `.glass-*` estavam fora de qualquer `@layer`, e no Tailwind 4 uma regra solta ganha a qualquer utility (`pl-10`, `pr-12`, `text-base`). Correcção: os dois blocos de vidro de `app/globals.css` passaram para `@layer components`.
