# Componentes reutilizáveis

Biblioteca de componentes de interface em React, com demonstração local, temas claros/escuros e paletas configuráveis por variáveis CSS.

## Stack

- React 19 e React DOM 19
- Vite 8
- Tailwind CSS 4 com `@tailwindcss/vite`
- JavaScript/JSX e alias `@` para `src`
- Lucide React para ícones
- `clsx` e `tailwind-merge` para composição de classes
- Oxlint para lint
- CSS custom properties para temas, paletas, tipografia e tokens visuais

## Pré-requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Executar o projeto

Na raiz do repositório:

```bash
npm ci
npm run dev
```

O Vite inicia o servidor em `http://localhost:3030`. O navegador é aberto automaticamente.

### Outros comandos

```bash
npm run build   # gera a versão de produção em dist/
npm run preview # serve localmente o build de produção
npm run lint    # executa o Oxlint
```

## Estrutura

```text
src/
├── App.jsx                 # demonstração dos componentes
├── main.jsx                # ponto de entrada React
├── components/ui/
│   ├── display/            # badge, card, separator
│   ├── feedback/           # progress, toast, toaster
│   ├── forms/              # button, checkbox, input, label, select, switch, textarea
│   ├── navigation/         # tabs, theme-toggle
│   └── overlay/            # command, dialog, dropdown-menu, popover
├── lib/                    # utilitários e hooks
├── styles/globals.css      # integração com Tailwind e estilos globais
└── theme/palette.css       # tokens e paletas
```

## Utilizar os componentes

Os componentes públicos são exportados por `src/components/ui/index.js` e podem ser importados pelo barrel:

```jsx
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui'

export function Exemplo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Título</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Confirmar</Button>
      </CardContent>
    </Card>
  )
}
```

Para usar a biblioteca em outro projeto React:

1. Copie `src/components/ui`, `src/lib`, `src/theme` e `src/styles/globals.css`.
2. Instale as dependências necessárias:

   ```bash
   npm install react react-dom lucide-react clsx tailwind-merge
   npm install -D tailwindcss @tailwindcss/vite
   ```

3. Configure o plugin do Tailwind no Vite:

   ```js
   import tailwindcss from '@tailwindcss/vite'

   export default defineConfig({
     plugins: [tailwindcss()],
   })
   ```

4. Configure o alias `@` para o diretório `src`.
5. Importe `src/styles/globals.css` no ponto de entrada da aplicação.
6. Ajuste as fontes em `index.html`, se necessário. Sem os links externos do projeto, o sistema usa as fontes padrão.

## Temas e paletas

Os estilos visuais são definidos por tokens em `src/theme/palette.css` e derivados em `src/styles/globals.css`.

- Alterne o tema claro/escuro pelo atributo `data-theme` no elemento `<html>`.
- Altere a paleta pelo atributo `data-palette` no elemento `<html>`.
- Para criar ou ajustar uma paleta, edite `src/theme/palette.css`.
- Ao criar componentes, prefira os tokens existentes, como `bg-surface`, `text-fg`, `bg-primary`, `border-line` e `rounded-control`, em vez de cores fixas.

## Desenvolvimento

Antes de finalizar uma alteração, execute:

```bash
npm run lint
npm run build
```

## Licença

Este projeto está licenciado sob a [GNU General Public License v3.0](./LICENSE).
