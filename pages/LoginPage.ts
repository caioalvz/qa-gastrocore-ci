import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly titulo: Locator;
  readonly botaoEntrar: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titulo = page.getByText('Ambiente de Testes');
    this.botaoEntrar = page.getByRole('button', { name: 'Entrar no Sistema' });
  }

  async abrir() {
    await this.page.goto('/');
    await expect(this.botaoEntrar).toBeVisible();
  }

  perfil(nome: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(nome) });
  }

  async entrarComoPerfil(nome: string) {
    await this.perfil(nome).click();
  }
}
