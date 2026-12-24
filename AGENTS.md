# AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

> Os blocos acima, entre os comentários `BEGIN:nextjs-*` e `END:nextjs-*`, são gerados e mantidos pelo `next dev`/`next build`.
> Não edite nem remova esses blocos: o Next.js os recria. As regras do projeto ficam a partir daqui.

Orientações para agentes de IA (e pessoas) que trabalham neste repositório.

## Sobre o projeto

**clone-tabnews-ai** é um clone do [TabNews](https://www.tabnews.com.br), feito com Next.js.

## Stack

| Tecnologia             | Versão     | Observação                                                        |
| ---------------------- | ---------- | ----------------------------------------------------------------- |
| Node.js                | >= 22.22.1 | Mínimo exigido pelo lint-staged 17 (o Next.js 16 pede >= 20.9.0)  |
| Next.js                | 16.5.3     | App Router (pasta `app/`)                                         |
| React                  | 19.3.1     |                                                                   |
| React DOM              | 19.3.1     | Mesma versão do `react`                                           |
| react-confetti         | 6.4.0      | Animação de confete na página inicial                             |
| ESLint                 | 10.17.0    | Só em desenvolvimento; exige Node.js ^20.19.0, ^22.13.0 ou >= 24  |
| eslint-config-next     | 16.5.3     | Mesma versão do `next`                                            |
| Prettier               | 3.10.3     | Formatação do código, com a configuração padrão                   |
| eslint-config-prettier | 10.2.0     | Desliga as regras do ESLint que conflitam com o Prettier          |
| husky                  | 9.1.7      | Hooks do Git (pasta `.husky/`)                                    |
| lint-staged            | 17.7.1     | Roda ESLint e Prettier nos arquivos do commit                     |
| vitest                 | 5.1.2      | Testes (pasta `tests/`); exige Node.js ^22.12.0, ^24.0.0 ou >= 26 |

## Regra de versões (importante)

- **Todas as dependências ficam com a versão exata** no `package.json`: nada de `^` ou `~`.
- O `.npmrc` tem `save-exact=true`, então o `npm install <pacote>` já salva a versão fixa.
- O `package-lock.json` **deve ser commitado**.
- **Não atualize dependências por conta própria**, nem mesmo quando o Next.js exibir um lembrete de upgrade (bloco `nextjs-agent-upgrade` acima). Avise o usuário e espere a decisão dele.
- Atualização de versão é uma tarefa separada e feita de propósito:
  1. Rodar `npm outdated` para ver o que mudou.
  2. Ler o changelog e o guia de upgrade (no caso do Next.js: https://nextjs.org/docs/app/guides/upgrading).
  3. Verificar se há breaking changes e se as `peerDependencies` continuam compatíveis (ex.: `next` × `react`/`react-dom`).
  4. Atualizar para uma versão exata (`npm install next@X.Y.Z`), rodar `npm run build` e testar.
  5. Atualizar a tabela de versões deste arquivo.
- Use sempre versões estáveis (`latest` no npm). Evite `canary`, `rc`, `beta` e `preview`.

## Comandos

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento (http://localhost:3000)
npm run build    # build de produção (use para validar mudanças)
npm run start    # sobe o build de produção
npm test         # faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor
npm run lint     # analisa o código com o ESLint
npm run lint:fix # aplica as correções automáticas do ESLint
npm run format   # formata os arquivos com o Prettier
npm run format:check # só verifica a formatação, sem alterar nada
```

## Estrutura

```
app/
  layout.js            # layout raiz (lang="pt-BR")
  page.js              # página inicial (/): página "em construção"
  page.module.css      # estilos da página inicial
  components/
    ConfettiEffect.js  # confete ao carregar (Client Component)
  lib/
    tabnews.js         # acesso à API pública do TabNews
tests/
  pages.test.js        # testes das páginas, contra o build de produção
  setup/
    server.js          # sobe e desliga o servidor usado nos testes
```

## Convenções

### Idioma

- **Inglês** para tudo que é código e estrutura: nomes de pastas, arquivos, funções (inclusive auxiliares), variáveis, componentes, rotas e afins.
  - Ex.: `app/posts/page.js`, `getUserPosts()`, `const publishedAt`, `<PostCard />`.
- **Português (Brasil)** para o que é texto: conteúdo da interface, mensagens de erro exibidas ao usuário e documentação.
  - Ex.: `<h1>Publicações recentes</h1>`, `"Usuário não encontrado."`.
- **Comentários no código:** em português.
- **Mensagens de commit:** em inglês, seguindo [Conventional Commits](https://www.conventionalcommits.org/).
  - Formato: `<type>(<scope opcional>): <descrição no imperativo, minúscula, sem ponto final>`
  - Tipos comuns: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore`.
  - Ex.: `feat: add post listing page`, `fix(auth): handle expired session`, `build: upgrade next to 16.6.0`.

### Geral

- **Hook de pré-commit:** o Husky roda o `lint-staged` a cada `git commit`, só nos arquivos em stage. O ESLint (`--fix`) e o Prettier (`--write`) corrigem o que dá e incluem a correção no commit; erros ou avisos do ESLint que sobrarem, ou erros de sintaxe, cancelam o commit. Não pule o hook com `--no-verify`.
- **CI:** o workflow `.github/workflows/lint.yml` roda o ESLint (avisos também reprovam) e o Prettier em todo pull request, e o `.github/workflows/test.yml` roda o `npm test`. As Actions também ficam com a versão exata (ex.: `actions/checkout@v7.0.1`).
- Antes de considerar uma mudança pronta, rode `npm run build` e confira que passa sem erros.
- Não commite segredos: arquivos `.env*.local` estão no `.gitignore`.
