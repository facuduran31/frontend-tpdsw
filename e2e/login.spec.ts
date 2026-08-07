import { test, expect } from '@playwright/test';

test('la pantalla de login muestra el formulario de acceso', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByRole('heading', { name: 'BIENVENIDO' })).toBeVisible();
  await expect(page.locator('#InputEmail')).toBeVisible();
  await expect(page.locator('#InputPassword')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Ingresar' })).toBeVisible();
});
