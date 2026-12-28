# Biblioteca de componentes

## Usar em outro projeto
1. Copie `src/components/ui`, `src/lib`, `src/theme` e `src/styles`.
2. Instale: `npm i clsx tailwind-merge lucide-react` e Tailwind CSS 4.
3. Configure o alias `@` para `src` e importe `styles/globals.css`.
4. Edite somente `src/theme/palette.css`.

Fontes: inclua o `<link>` do `index.html` (sem ele, usa a fonte do sistema).

## Estrutura
`forms/`, `display/`, `overlay/`, `feedback/`, `navigation/`. Importe sempre de `@/components/ui`.

## Regra para componentes novos
Use só tokens (`bg-surface`, `text-fg`, `bg-primary`, `border-line`, `rounded-control`), nunca cores fixas.
