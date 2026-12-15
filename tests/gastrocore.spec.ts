import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('GastroCore Lab - fluxos E2E', () => {
  test('tela de login exibe os perfis de homologação', async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();

    await expect(login.titulo).toBeVisible();
    await expect(login.perfil('Helena Tavares')).toBeVisible();
    await expect(login.perfil('Chef Antônio Silva')).toBeVisible();
  });

  test('login rápido como ADMIN abre o painel com a Central de Ações', async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.abrir();
    await login.entrarComoPerfil('Helena Tavares');

    await dashboard.aguardarCarregamento();
    await expect(dashboard.desempenhoPorCozinha).toBeVisible();
  });

  test('filtro por cozinha mostra apenas a unidade industrial', async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.abrir();
    await login.entrarComoPerfil('Helena Tavares');
    await dashboard.aguardarCarregamento();

    await dashboard.filtrarCozinha('unit-industrial');

    await expect(dashboard.unidade('Unidade Industrial Metalmecânica')).toBeVisible();
    await expect(dashboard.unidade('Unidade Hospitalar São Lucas')).toHaveCount(0);
    await expect(dashboard.unidade('Unidade Colégio Monteiro Lobato')).toHaveCount(0);
  });
});
