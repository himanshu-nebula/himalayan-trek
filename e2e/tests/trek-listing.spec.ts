import { test, expect } from '@playwright/test';

test.describe('Trek Listing Page — Layout', () => {
  test('page header shows title and description', async ({ page }) => {
    await page.goto('/treks');

    await expect(page.getByText('Himalayan Expeditions')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'All Treks' }),
    ).toBeVisible();
  });

  test('displays all 6 trek cards by default', async ({ page }) => {
    await page.goto('/treks');

    // Results count text
    await expect(page.getByText(/6 treks found/i)).toBeVisible();

    // Count trek card links
    const cards = page.getByRole('link', { name: /View Trek/i });
    await expect(cards.first()).toBeVisible();
    expect(await cards.count(), 'should show 6 trek cards').toBe(6);
  });

  test('each card links to /treks/[slug]', async ({ page }) => {
    await page.goto('/treks');

    const cards = page.getByRole('link', { name: /View Trek/i });
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      const href = await cards.nth(i).getAttribute('href');
      expect(href, `card ${i} should link to /treks/something`).toMatch(/^\/treks\//);
    }
  });
});

test.describe('Trek Listing Page — Sidebar Filters', () => {
  test('difficulty filter has all options', async ({ page }) => {
    await page.goto('/treks');

    await expect(page.getByText('Difficulty Level')).toBeVisible();
    for (const label of ['All Levels', 'Easy', 'Moderate', 'Difficult']) {
      await expect(
        page.getByRole('button', { name: label, exact: true }),
      ).toBeVisible();
    }
  });

  test('duration filter has all options', async ({ page }) => {
    await page.goto('/treks');

    await expect(page.getByText('Duration')).toBeVisible();
    for (const label of ['All Durations', '1 Day', '2 Days', '3-4 Days', '5+ Days (Expeditions)']) {
      await expect(
        page.getByRole('button', { name: label, exact: true }),
      ).toBeVisible();
    }
  });
});

test.describe('Trek Listing Page — Filtering Behavior', () => {
  test('selecting Easy difficulty filters treks', async ({ page }) => {
    await page.goto('/treks');

    await page.getByRole('button', { name: 'Easy', exact: true }).click();

    // URL should update
    await expect(page).toHaveURL(/difficulty=Easy/);

    // Should show fewer treks (kedarkantha, nag-tibba, triund = 3)
    const cards = page.getByRole('link', { name: /View Trek/i });
    await expect(cards.first()).toBeVisible();
    expect(await cards.count(), 'should show 3 Easy treks').toBe(3);

    await expect(page.getByText(/3 treks found/i)).toBeVisible();
  });

  test('selecting 1 Day duration filters treks', async ({ page }) => {
    await page.goto('/treks');

    await page.getByRole('button', { name: '1 Day', exact: true }).click();

    await expect(page).toHaveURL(/duration=1d/);

    const cards = page.getByRole('link', { name: /View Trek/i });
    expect(await cards.count(), 'should show 2 one-day treks').toBe(2);
  });

  test('Clear all button resets filters', async ({ page }) => {
    await page.goto('/treks?difficulty=Easy');

    await expect(page.getByText(/treks found/i)).toBeVisible();

    const clearBtn = page.getByRole('button', { name: 'Clear all' });
    await expect(clearBtn).toBeVisible();
    await clearBtn.click();

    await expect(page).toHaveURL(/\/treks$/);
    await expect(page.getByText(/6 treks found/i)).toBeVisible();
  });
});

test.describe('Trek Listing Page — Empty State', () => {
  test('no results message displays when filters yield no treks', async ({ page }) => {
    // Difficult + 1d → no treks match
    await page.goto('/treks?difficulty=Difficult&duration=1d');

    await expect(page.getByText('No treks found')).toBeVisible();
    await expect(page.getByText(/Try adjusting your filters/i)).toBeVisible();
  });
});
