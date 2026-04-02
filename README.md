# Projeto de automação com Playwright + Gherkin

Este projeto automatiza testes end-to-end no site de demonstração **The Internet** usando **Playwright**, **Gherkin** e **playwright-bdd**.

## Aplicação escolhida
- Site: `https://the-internet.herokuapp.com`
- Funcionalidades automatizadas:
  - Login
  - Checkboxes
  - Dropdown
  - Add/Remove Elements

## Estrutura do projeto

```text
playwright-bdd-the-internet/
├── .github/workflows/playwright.yml
├── docs/coverage-matrix.md
├── features/
│   ├── auth/login.feature
│   └── ui/
│       ├── add-remove.feature
│       ├── checkboxes.feature
│       └── dropdown.feature
├── tests/
│   ├── pages/
│   ├── steps/
│   └── support/
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Pré-requisitos
- Node.js 20+
- npm 10+

## Instalação

```bash
npm install
npx playwright install
```

## Execução dos testes

```bash
npm test
```

## Abrir relatório HTML

```bash
npm run report
```

## Cobertura de requisitos
A matriz completa está em `docs/coverage-matrix.md`.

## Cenários em Gherkin
Os cenários ficam no subdiretório `features/`, conforme solicitado no enunciado.

## Integração contínua
O workflow `.github/workflows/playwright.yml` executa automaticamente os testes no GitHub Actions em `push` e `pull_request`, além de publicar:
- relatório HTML do Playwright
- evidências em `test-results`

## Observações importantes
- O arquivo `tests/support/bdd.ts` usa `test` de `playwright-bdd` e `expect` de `@playwright/test`.
- Os steps usam a fixture padrão `page`, o que evita erros de tipagem com fixtures customizadas não declaradas.
- O step de Add/Remove aceita tanto `1 vez` quanto `2 vezes`.

## Subindo no GitHub

```bash
git init
git add .
git commit -m "feat: adiciona automação BDD com Playwright"
git branch -M main
git remote add origin <https://github.com/lucasdelimagarreto/The_Internet_Tests>
git push -u origin main
```
