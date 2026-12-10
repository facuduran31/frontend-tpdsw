import { test, expect, Page } from '@playwright/test';

// Requiere el backend en http://localhost:3180 con la semilla de demo cargada.

async function iniciarSesion(page: Page, email: string, password: string) {
  await page.goto('/login');
  await page.locator('#InputEmail').fill(email);
  await page.locator('#InputPassword').fill(password);
  await page.getByRole('button', { name: 'Ingresar' }).click();
}

async function cerrarDialogo(page: Page) {
  await page.getByRole('button', { name: 'Cerrar' }).click();
}

test('el docente registra un requerimiento y el encargado lo atiende', async ({ page }) => {
  // 1. El docente inicia sesión y registra una reserva de laboratorio
  await iniciarSesion(page, 'docente@demo.com', 'salademo2026');
  await expect(page).toHaveURL(/paneldocente/);

  await page.getByRole('button', { name: 'Nuevo requerimiento' }).click();
  await page.locator('#selectTipoRequerimiento').click();
  await page.getByRole('option', { name: 'Reserva de laboratorio' }).click();
  await page.locator('#selectTipoReserva').click();
  await page.getByRole('option', { name: 'Por fecha' }).click();
  await page.locator('#selectFechaInicio').fill('2027-03-15');
  await page.locator('#materia').fill('Desarrollo de Software');
  await page.locator('#horaInicio').fill('10:00');
  await page.locator('#horaFin').fill('12:00');

  // El id del nuevo requerimiento viene en la respuesta del POST
  const respuesta = page.waitForResponse(
    (r) => r.url().endsWith('/api/requerimientos') && r.request().method() === 'POST',
  );
  await page.getByRole('button', { name: 'Enviar' }).click();
  const { id } = await (await respuesta).json();
  await expect(page.getByText('Se ha creado con éxito el requerimiento')).toBeVisible();
  await cerrarDialogo(page);

  // 2. Cierra sesión
  await page.getByRole('button', { name: 'Cerrar sesión' }).click();
  await expect(page).toHaveURL(/login/);

  // 3. El encargado inicia sesión, filtra por Pendiente y abre el requerimiento
  await iniciarSesion(page, 'encargado@demo.com', 'salademo2026');
  await expect(page).toHaveURL(/panelencargado/);
  await page.goto('/requerimientos');
  await page.locator('#filtroEstado').click();
  await page.getByRole('option', { name: 'Pendiente' }).click();

  const fila = page.locator('tr', { has: page.getByRole('cell', { name: String(id), exact: true }) });
  await expect(fila).toContainText('Pendiente');
  await fila.getByRole('button', { name: 'Ver' }).click();

  // 4. Lo atiende asignando un laboratorio
  await expect(page.locator('#estadoActual')).toContainText('Pendiente');
  await page.locator('#selectEstado').click();
  await page.getByRole('option', { name: 'Atendido' }).click();
  await page.locator('#selectLaboratorio').click();
  await page.getByRole('option').nth(1).click();
  await page.locator('#comentario').fill('Reservado para el horario pedido');
  await page.getByRole('button', { name: 'Guardar' }).click();
  await expect(page.getByRole('heading', { name: 'Estado actualizado' })).toBeVisible();
  await cerrarDialogo(page);

  // 5. El detalle muestra el estado nuevo
  await expect(page.locator('#estadoActual')).toContainText('Atendido');
});
