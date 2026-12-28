import { test, expect } from '@playwright/test';

test.describe('Portfolio', () => {
  test('home page loads full name in header, nature backdrop, flagships, and accurate contact details', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('header')).toContainText('Gnana Rajeswara Reddy');
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Autonomous agents and production web systems/i,
      }),
    ).toBeVisible();
    await expect(page.locator('img[src="/backdrop/nature-daylight.png"]')).toBeAttached();
    await expect(page.getByText('Akashavani AI Voice Telecalling')).toBeVisible();
    await expect(page.getByText('Ads Studio & AI Video Director')).toBeVisible();
    await expect(page.getByText('AI Instagram Email Publishing Agent')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();

    const bodyText = (await page.locator('body').innerText()) || '';
    expect(bodyText).not.toMatch(/9381265797/i);
    expect(bodyText).not.toMatch(/sudoku/i);
    expect(bodyText).not.toMatch(/whatsapp/i);
  });

  test('light and dark theme toggle persists cleanly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);

    await page.getByRole('button', { name: /switch to dark theme/i }).click();
    await expect(page.locator('html')).toHaveClass(/\bdark\b/);

    await page.reload();
    await expect(page.locator('html')).toHaveClass(/\bdark\b/);
  });

  test('all work archive filtering and case study video navigation work', async ({ page }) => {
    await page.goto('/work');
    await expect(page.getByRole('heading', { level: 1, name: /all work/i })).toBeVisible();

    await page.getByRole('tab', { name: /AI & Agents/i }).click();
    await expect(page.getByText('Akashavani AI Voice Telecalling')).toBeVisible();
    await expect(page.getByText('Satya Stores E-Commerce & Admin')).toHaveCount(0);

    await page.goto('/work/akashavani-voice-ai');
    await expect(
      page.getByRole('heading', { level: 1, name: /Akashavani AI Voice Telecalling/i }),
    ).toBeVisible();
    await expect(page.locator('video')).toBeVisible();
  });

  test('no horizontal overflow on viewport', async ({ page }) => {
    await page.goto('/');
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(hasOverflow).toBe(false);
  });
});
