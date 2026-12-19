# rooudom

Loja de moda sob encomenda com catálogo, personalização de peças e carrinho.

## Como explorar

Em `/catalog`, abra um produto e passe para `/personalizar/:id`. Revise a peça no carrinho em `/cart`. A página `/como-funciona` explica o fluxo.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/app/App.tsx)
- [`src/app/pages/Customize.tsx`](src/app/pages/Customize.tsx)
- [Dependências e comandos](package.json)

Ao trocar imagens, confira o produto tanto no catálogo quanto no personalizador. Preserve os créditos de ATTRIBUTIONS.md.

## Validação e publicação

Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
