import { test, expect } from '@playwright/test';

test.describe('Edge Cases — 404 Not Found Trek', () => {
  test('non-existent trek shows 404 page', async ({ page }) => {
    await page.goto('/treks/nonexistent-trek-slug');

    // Should show the 404 not found content
    await expect(page.getByText('404 - Not Found')).toBeVisible();
    await expect(page.getByText(/does not exist/i)).toBeVisible();
  });

  test('404 page has Go to Home link', async ({ page }) => {
    await page.goto('/treks/nonexistent-trek-slug');

    const homeLink = page.getByRole('link', { name: 'Go to Home' });
    await expect(homeLink).toBeVisible();
  });
});

test.describe('Edge Cases — Services Redirect', () => {
  test('visiting /services redirects to /treks', async ({ page }) => {
    await page.goto('/services');
    await expect(page).toHaveURL(/\/treks$/);
  });
});

test.describe('Edge Cases — Empty Filter Results', () => {
  test('impossible filter combination shows empty state', async ({ page }) => {
    await page.goto('/treks?difficulty=Difficult&duration=1d');

    await expect(page.getByText('No treks found')).toBeVisible();
    await expect(page.getByText(/Try adjusting your filters/i)).toBeVisible();
  });
});

test.describe('Edge Cases — Broken Images', () => {
  test('homepage images load without errors', async ({ page }) => {
    const brokenImages: string[] = [];

    page.on('response', (response) => {
      if (response.url().match(/\.(jpg|jpeg|png|gif|webp|svg)/i)) {
        if (response.status() >= 400) {
          brokenImages.push(`${response.status()}: ${response.url()}`);
        }
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(brokenImages, `Broken images: ${brokenImages.join(', ')}`).toHaveLength(0);
  });

  test('trek listing page images load without errors', async ({ page }) => {
    const brokenImages: string[] = [];

    page.on('response', (response) => {
      if (response.url().match(/\.(jpg|jpeg|png|gif|webp|svg)/i)) {
        if (response.status() >= 400) {
          brokenImages.push(`${response.status()}: ${response.url()}`);
        }
      }
    });

    await page.goto('/treks');
    await page.waitForLoadState('networkidle');

    expect(brokenImages, `Broken images: ${brokenImages.join(', ')}`).toHaveLength(0);
  });

  test('trek detail page images load without errors', async ({ page }) => {
    const brokenImages: string[] = [];

    page.on('response', (response) => {
      if (response.url().match(/\.(jpg|jpeg|png|gif|webp|svg)/i)) {
        if (response.status() >= 400) {
          brokenImages.push(`${response.status()}: ${response.url()}`);
        }
      }
    });

    await page.goto('/treks/valley-of-flowers');
    await page.waitForLoadState('networkidle');

    expect(brokenImages, `Broken images: ${brokenImages.join(', ')}`).toHaveLength(0);
  });
});

test.describe('Edge Cases — Navigation Between Pages', () => {
  test('full user journey: home → treks → detail → back', async ({ page }) => {
    // Start at home
    await page.goto('/');
    await expect(page).toHaveURL(/\/$/);

    // Click Explore Treks
    await page.getByRole('link', { name: 'Explore Treks' }).click();
    await expect(page).toHaveURL(/\/treks$/);

    // Click first View Trek link to go to detail page
    await page.getByRole('link', { name: /View Trek/i }).first().click();
    await expect(page).toHaveURL(/\/treks\//);

    // Navigate back via browser
    await page.goBack();
    await expect(page).toHaveURL(/\/treks$/);
  });

  test('homepage featured trek links to detail page', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'View Full Details' }).click();
    await expect(page).toHaveURL(/\/treks\/valley-of-flowers$/);
  });
});
