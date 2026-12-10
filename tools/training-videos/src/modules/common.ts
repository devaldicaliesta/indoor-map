// Langkah bersama naskah modul: masuk Admin dan berpindah menu. Akun mengikuti server demo
// (docs/demo/README.md); semua memakai password demo yang sama.
import { expect, type Page } from '@playwright/test';

export interface Target {
  adminUrl: string;
  visitorUrl: string;
  password: string;
  superAdmin: string;
  /** Venue demo yang dibuka di Visitor pada modul Operator (dikelola akun Operator demo). */
  venueId: string;
}

export const DEMO_ACCOUNTS = {
  admin: 'rina.wijayanti@panduarah.example',
  editor: 'budi.santoso@panduarah.example',
  operator: 'andi.pratama@panduarah.example',
} as const;

export async function openLogin(page: Page, target: Target) {
  await page.goto(new URL('/login', target.adminUrl).href);
  await expect(page.getByRole('button', { name: 'Masuk' })).toBeVisible();
}

export async function signIn(page: Page, email: string, password: string) {
  await page.getByLabel('Email').pressSequentially(email, { delay: 25 });
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Masuk' }).click();
  await expect(page).not.toHaveURL(/\/login$/);
}

/** Pindah menu lewat sidebar (atau menu HP) agar peserta melihat letak menunya. */
export async function nav(page: Page, label: string) {
  const menu = page.getByRole('button', { name: 'Buka menu' });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole('link', { name: label, exact: true }).first().click();
  await page.waitForLoadState('networkidle').catch(() => undefined);
}
