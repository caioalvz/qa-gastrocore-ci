# qa-gastrocore-ci

[![QA E2E](https://github.com/caioalvz/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg)](https://github.com/caioalvz/qa-gastrocore-ci/actions/workflows/qa-e2e.yml)

Testes E2E em Playwright contra o ambiente público do GastroCore Lab (`https://lab.gastrocore.cesic.com.br`), executados em uma esteira de CI no GitHub Actions.

## Estratégia da esteira

Os testes rodam a cada `push` e `pull_request` na `main`, para barrar regressões antes do merge, e também manualmente via `workflow_dispatch`, escolhendo o navegador (chromium, firefox ou webkit). O job usa `timeout-minutes` para não travar a fila, e `concurrency` cancela execuções antigas da mesma branch. Em CI o Playwright ativa `forbidOnly` e 2 `retries`, com screenshot em falha e trace no primeiro retry. O relatório HTML é publicado como artifact (`playwright-report`, 7 dias) com `if: always()`, então fica disponível mesmo quando a esteira fica vermelha.

## Cenários cobertos

1. Tela de login exibe os perfis de homologação.
2. Login rápido como ADMIN abre o painel com a Central de Ações.
3. Filtro por cozinha mostra apenas a unidade industrial.

## Como executar localmente

```bash
npm ci
npx playwright install
npm test            # todos os navegadores
npx playwright test --project=chromium
npm run report      # abre o relatório HTML
```

A URL base pode ser trocada com a variável `BASE_URL`; o padrão é o GastroCore Lab. Nenhuma credencial é necessária: o ambiente de homologação usa perfis de demonstração.

## Estrutura

- `tests/`: cenários E2E
- `pages/`: Page Objects (seletores encapsulados)
- `.github/workflows/qa-e2e.yml`: workflow do GitHub Actions
