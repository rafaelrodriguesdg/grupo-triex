# Grupo Triex

Ferramentas internas do Grupo Triex. A primeira é o **Gerador de e-mail**: monta, pré-visualiza e exporta e-mails HTML das marcas Grupo Triex, Triex Energia, Triex Açúcar e Triex Etanol.

## Rodar

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

O build gera `dist/`, um site estático que pode ser servido de qualquer pasta (`base: './'`).

## Estrutura

```
src/
  styles/            tokens do design system Grupo Triex (cores por marca, tipografia, Roboto) e base global
  components/ui/     componentes de interface: Button, TextButton, DashedButton, IconButton,
                     Field, TextInput, TextArea, Select, Checkbox, Tabs, Modal, Dialog, Toast
  email/             motor do e-mail, sem React: marcas, blocos, presets, montagem do HTML e armazenamento
  features/generator/
    EmailGenerator.jsx   tela do gerador (cabeçalho, estrutura, pré-visualização, edição, modais)
    useEmailGenerator.js estado e ações: e-mail aberto, presets, biblioteca, rodapés, backups
    doc.js               funções puras sobre o documento (instanciar blocos, trocar links do site, exportar)
    modals/              Exportar HTML, Salvar preset, Meus presets, Biblioteca, Editar rodapé
public/assets/logos/  logos SVG das marcas (usadas só se a marca não tiver logo hospedada)
```

## Convenções

- Cores, fontes e o acento de cada marca vêm de `src/styles/tokens/` (`--brand-navy`, `--text-ink*`, `--line-rule`, `--surface-mist`, `--doc-accent`). O tema muda com `data-theme` na raiz do gerador.
- Só Roboto 400 e 500. Textos da interface em português do Brasil, sentence case, sem travessão e sem emoji.
- Classes CSS com prefixo `ui-` nos componentes compartilhados e `gen-` nas telas do gerador.
- O HTML do e-mail é feito só pelo motor em `src/email/`: tabelas e CSS inline, 600 px, responsivo e compatível com Outlook. Ao exportar, acentos viram entidades HTML e as linhas ficam abaixo de 998 caracteres.

## Dados

E-mail aberto, presets, biblioteca e textos de rodapé ficam no `localStorage` do navegador (prefixo `triex-email:`). Presets e biblioteca podem ser exportados e importados como backup `.json`.
