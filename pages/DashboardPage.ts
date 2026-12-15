import { expect, type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly centralDeAcoes: Locator;
  readonly desempenhoPorCozinha: Locator;
  readonly filtroCozinha: Locator;

  constructor(page: Page) {
    this.page = page;
    this.centralDeAcoes = page.getByText('Central de Ações Imediatas');
    this.desempenhoPorCozinha = page.getByText('Desempenho por Cozinha / Contrato');
    // O seletor de cozinha é o <select> que contém a opção da unidade industrial.
    this.filtroCozinha = page
      .locator('select')
      .filter({ has: page.locator('option[value="unit-industrial"]') });
  }

  async aguardarCarregamento() {
    await expect(this.centralDeAcoes).toBeVisible({ timeout: 20_000 });
  }

  async filtrarCozinha(valor: 'all' | 'unit-escolar' | 'unit-hospitalar' | 'unit-industrial') {
    await this.filtroCozinha.selectOption(valor);
  }

  unidade(nome: string): Locator {
    return this.page.getByText(nome);
  }
}
